/**
 * Zero-Knowledge Client-Side Vault
 * 
 * Standards-compliant, 100% native Web Crypto API implementation
 * (Zero external dependencies - $0 Cost)
 * 
 * Cryptographic Primitives:
 * - Asymmetric: RSA-OAEP 2048-bit (SHA-256)
 * - Symmetric: AES-256-GCM (fresh key & 96-bit IV per record)
 * - Hash Chaining: SHA-256
 * - Key Derivation: PBKDF2 (300,000 iterations, SHA-256) + AES-256-GCM for encrypted key-at-rest
 */

const subtle = (typeof window !== 'undefined' ? window.crypto : globalThis.crypto)?.subtle;

if (!subtle) {
  throw new Error("Fatal: Web Crypto API (crypto.subtle) is not available in this environment.");
}

export const GENESIS_PREV_HASH = "0".repeat(64);

export interface SealedEnvelope {
  ciphertext: string;       // Base64 encoded AES-256-GCM ciphertext + auth tag
  iv: string;               // Base64 encoded 96-bit IV
  wrappedKey: string;       // Base64 encoded RSA-OAEP wrapped AES-256 key
  recordHash: string;       // SHA-256 chain hash for tamper-evidence
  prevHash: string;         // SHA-256 hash of previous ledger record
  timestamp: number;        // Epoch millisecond timestamp
  version: "1.0-zk";
}

export interface EncryptedPrivateKeyBackup {
  encryptedKey: string;     // Base64 encoded encrypted PKCS#8 private key
  salt: string;             // Base64 encoded PBKDF2 salt (16 bytes)
  iv: string;               // Base64 encoded AES-GCM IV (12 bytes)
  iterations: number;       // PBKDF2 iterations (300,000)
}

export interface KeyPairResult {
  publicKey: CryptoKey;
  privateKey: CryptoKey;
  publicKeySpkiBase64: string;
  privateKeyPkcs8Base64: string;
}

// ---------------------------------------------------------
// Buffer / Base64 Conversion Helpers (Pure Web Standards)
// ---------------------------------------------------------

export function arrayBufferToBase64(buffer: ArrayBuffer | Uint8Array): string {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return typeof btoa !== "undefined"
    ? btoa(binary)
    : Buffer.from(bytes).toString("base64");
}

export function base64ToArrayBuffer(base64: string): ArrayBuffer {
  if (typeof atob !== "undefined") {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes.buffer;
  }
  const buf = Buffer.from(base64, "base64");
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
}

export function bufferToHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ---------------------------------------------------------
// Master Key Management (RSA-OAEP-2048 + SHA-256)
// ---------------------------------------------------------

/**
 * Generates an RSA-OAEP 2048-bit keypair for Zero-Knowledge envelope encryption.
 */
export async function generateMasterKeyPair(): Promise<KeyPairResult> {
  const keyPair = await subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]), // 65537
      hash: "SHA-256",
    },
    true, // extractable
    ["wrapKey", "unwrapKey", "encrypt", "decrypt"]
  );

  const spkiBuffer = await subtle.exportKey("spki", keyPair.publicKey);
  const pkcs8Buffer = await subtle.exportKey("pkcs8", keyPair.privateKey);

  return {
    publicKey: keyPair.publicKey,
    privateKey: keyPair.privateKey,
    publicKeySpkiBase64: arrayBufferToBase64(spkiBuffer),
    privateKeyPkcs8Base64: arrayBufferToBase64(pkcs8Buffer),
  };
}

/**
 * Imports an RSA-OAEP public key from SPKI Base64.
 */
export async function importPublicKey(spkiBase64: string): Promise<CryptoKey> {
  const keyBuffer = base64ToArrayBuffer(spkiBase64);
  return subtle.importKey(
    "spki",
    keyBuffer,
    {
      name: "RSA-OAEP",
      hash: "SHA-256",
    },
    true,
    ["wrapKey", "encrypt"]
  );
}

/**
 * Imports an RSA-OAEP private key from PKCS#8 Base64.
 */
export async function importPrivateKey(pkcs8Base64: string): Promise<CryptoKey> {
  const keyBuffer = base64ToArrayBuffer(pkcs8Base64);
  return subtle.importKey(
    "pkcs8",
    keyBuffer,
    {
      name: "RSA-OAEP",
      hash: "SHA-256",
    },
    true,
    ["unwrapKey", "decrypt"]
  );
}

// ---------------------------------------------------------
// Passphrase/Passkey Protection for Private Key at Rest
// ---------------------------------------------------------

/**
 * Encrypts a private key using PBKDF2 (300,000 rounds) + AES-256-GCM.
 */
export async function protectPrivateKeyWithPassphrase(
  privateKeyPkcs8Base64: string,
  passphrase: string
): Promise<EncryptedPrivateKeyBackup> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const iterations = 300000;

  const enc = new TextEncoder();
  const passwordKey = await subtle.importKey(
    "raw",
    enc.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  const aesKey = await subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations,
      hash: "SHA-256",
    },
    passwordKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"]
  );

  const rawKeyData = enc.encode(privateKeyPkcs8Base64);
  const encrypted = await subtle.encrypt(
    { name: "AES-GCM", iv },
    aesKey,
    rawKeyData
  );

  return {
    encryptedKey: arrayBufferToBase64(encrypted),
    salt: arrayBufferToBase64(salt),
    iv: arrayBufferToBase64(iv),
    iterations,
  };
}

/**
 * Decrypts a private key from backup using the passphrase.
 */
export async function unlockPrivateKeyWithPassphrase(
  backup: EncryptedPrivateKeyBackup,
  passphrase: string
): Promise<string> {
  const salt = new Uint8Array(base64ToArrayBuffer(backup.salt));
  const iv = new Uint8Array(base64ToArrayBuffer(backup.iv));
  const encryptedData = base64ToArrayBuffer(backup.encryptedKey);

  const enc = new TextEncoder();
  const passwordKey = await subtle.importKey(
    "raw",
    enc.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"]
  );

  const aesKey = await subtle.deriveKey(
    {
      name: "PBKDF2",
      salt,
      iterations: backup.iterations,
      hash: "SHA-256",
    },
    passwordKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );

  const decrypted = await subtle.decrypt(
    { name: "AES-GCM", iv },
    aesKey,
    encryptedData
  );

  return new TextDecoder().decode(decrypted);
}

// ---------------------------------------------------------
// Tamper-Evident SHA-256 Hash Chain
// ---------------------------------------------------------

/**
 * Computes deterministic SHA-256 chain hash:
 * SHA256(prevHash + "|" + ciphertext + "|" + timestamp)
 */
export async function computeChainHash(
  prevHash: string,
  ciphertext: string,
  timestamp: number
): Promise<string> {
  const safePrev = prevHash?.trim() ? prevHash : GENESIS_PREV_HASH;
  const message = `${safePrev}|${ciphertext}|${timestamp}`;
  const data = new TextEncoder().encode(message);
  const hashBuffer = await subtle.digest("SHA-256", data);
  return bufferToHex(hashBuffer);
}

// ---------------------------------------------------------
// Zero-Knowledge Client-Side Envelope Encryption & Decryption
// ---------------------------------------------------------

/**
 * Encrypts sensitive payload locally inside the client before any network dispatch.
 * 
 * 1. Generates ephemeral 256-bit AES-GCM key.
 * 2. Generates random 96-bit IV.
 * 3. Encrypts payload with AES-256-GCM.
 * 4. Wraps AES key with recipient RSA-OAEP public key.
 * 5. Computes tamper-evident SHA-256 chain hash.
 */
export async function sealRecord<T = unknown>(
  payload: T,
  recipientPublicKey: CryptoKey | string,
  prevHash: string = GENESIS_PREV_HASH,
  customTimestamp?: number
): Promise<SealedEnvelope> {
  const pubKey =
    typeof recipientPublicKey === "string"
      ? await importPublicKey(recipientPublicKey)
      : recipientPublicKey;

  // 1. Generate single-use ephemeral AES-256-GCM key
  const aesKey = await subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt"]
  );

  // 2. Generate cryptographically secure 96-bit (12-byte) IV
  const iv = crypto.getRandomValues(new Uint8Array(12));

  // 3. Encrypt payload
  const encodedPayload = new TextEncoder().encode(JSON.stringify(payload));
  const encryptedBuffer = await subtle.encrypt(
    { name: "AES-GCM", iv },
    aesKey,
    encodedPayload
  );
  const ciphertextBase64 = arrayBufferToBase64(encryptedBuffer);

  // 4. Wrap the ephemeral AES key with the recipient's RSA-OAEP public key
  const wrappedKeyBuffer = await subtle.wrapKey(
    "raw",
    aesKey,
    pubKey,
    { name: "RSA-OAEP" }
  );
  const wrappedKeyBase64 = arrayBufferToBase64(wrappedKeyBuffer);

  // 5. Compute tamper-evident hash chaining
  const timestamp = customTimestamp ?? Date.now();
  const safePrev = prevHash?.trim() ? prevHash : GENESIS_PREV_HASH;
  const recordHash = await computeChainHash(safePrev, ciphertextBase64, timestamp);

  return {
    ciphertext: ciphertextBase64,
    iv: arrayBufferToBase64(iv),
    wrappedKey: wrappedKeyBase64,
    recordHash,
    prevHash: safePrev,
    timestamp,
    version: "1.0-zk",
  };
}

/**
 * Decrypts a sealed envelope client-side using the recipient's private key.
 * Throws a hard authentication/decryption error if ciphertext, IV, or wrapped key is tampered with.
 */
export async function unsealRecord<T = unknown>(
  envelope: SealedEnvelope,
  recipientPrivateKey: CryptoKey | string
): Promise<T> {
  const privKey =
    typeof recipientPrivateKey === "string"
      ? await importPrivateKey(recipientPrivateKey)
      : recipientPrivateKey;

  // 1. Unwrap ephemeral AES key
  const wrappedKeyBuffer = base64ToArrayBuffer(envelope.wrappedKey);
  const aesKey = await subtle.unwrapKey(
    "raw",
    wrappedKeyBuffer,
    privKey,
    { name: "RSA-OAEP" },
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );

  // 2. Decrypt payload using AES-256-GCM
  const iv = new Uint8Array(base64ToArrayBuffer(envelope.iv));
  const ciphertextBuffer = base64ToArrayBuffer(envelope.ciphertext);

  const decryptedBuffer = await subtle.decrypt(
    { name: "AES-GCM", iv },
    aesKey,
    ciphertextBuffer
  );

  const jsonString = new TextDecoder().decode(decryptedBuffer);
  return JSON.parse(jsonString) as T;
}

/**
 * Verifies integrity of a sequential list of ledger envelopes.
 * Returns true if chain is unbroken; throws or returns false if tampered.
 */
export async function verifyAuditChain(
  chain: SealedEnvelope[]
): Promise<{ valid: boolean; failedIndex?: number; reason?: string }> {
  for (let i = 0; i < chain.length; i++) {
    const item = chain[i];
    const expectedPrev = i === 0 ? GENESIS_PREV_HASH : chain[i - 1].recordHash;

    if (item.prevHash !== expectedPrev) {
      return {
        valid: false,
        failedIndex: i,
        reason: `Previous hash mismatch at index ${i}. Expected ${expectedPrev}, found ${item.prevHash}`,
      };
    }

    const calculatedHash = await computeChainHash(
      item.prevHash,
      item.ciphertext,
      item.timestamp
    );

    if (calculatedHash !== item.recordHash) {
      return {
        valid: false,
        failedIndex: i,
        reason: `Record hash tampering detected at index ${i}. Expected ${calculatedHash}, found ${item.recordHash}`,
      };
    }
  }

  return { valid: true };
}
