/**
 * Standalone Zero-Knowledge & Tamper-Evident Test Suite
 * 
 * Verifies:
 * 1. RSA-OAEP 2048-bit keypair generation & SPKI/PKCS8 import/export.
 * 2. Client-side envelope encryption (AES-256-GCM + RSA-OAEP) roundtrip.
 * 3. 1-byte ciphertext tamper detection (MUST throw authentication error).
 * 4. 1-byte IV tamper detection (MUST throw authentication error).
 * 5. 1-byte Wrapped Key tamper detection (MUST throw authentication error).
 * 6. Tamper-evident SHA-256 ledger hash chaining continuity.
 * 7. Historical record tampering detection in the ledger.
 * 8. Passphrase protection for private keys at rest (PBKDF2 300,000 iterations + AES-256-GCM).
 */

import { webcrypto } from "node:crypto";

const subtle = (globalThis.crypto || webcrypto).subtle;
const cryptoObj = globalThis.crypto || webcrypto;

const GENESIS_PREV_HASH = "0".repeat(64);

// ---------------------------------------------------------------------------
// Pure standard conversion utilities
// ---------------------------------------------------------------------------
function arrayBufferToBase64(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  return Buffer.from(bytes).toString("base64");
}

function base64ToArrayBuffer(base64) {
  const buf = Buffer.from(base64, "base64");
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
}

function bufferToHex(buffer) {
  const bytes = new Uint8Array(buffer);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ---------------------------------------------------------------------------
// Cryptographic Primitives Implementation
// ---------------------------------------------------------------------------
async function generateMasterKeyPair() {
  const keyPair = await subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true,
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

async function computeChainHash(prevHash, ciphertext, timestamp) {
  const safePrev = prevHash?.trim() ? prevHash : GENESIS_PREV_HASH;
  const message = `${safePrev}|${ciphertext}|${timestamp}`;
  const data = new TextEncoder().encode(message);
  const hashBuffer = await subtle.digest("SHA-256", data);
  return bufferToHex(hashBuffer);
}

async function sealRecord(payload, publicKey, prevHash = GENESIS_PREV_HASH, timestamp = Date.now()) {
  const aesKey = await subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt"]
  );

  const iv = cryptoObj.getRandomValues(new Uint8Array(12));
  const encodedPayload = new TextEncoder().encode(JSON.stringify(payload));

  const encryptedBuffer = await subtle.encrypt(
    { name: "AES-GCM", iv },
    aesKey,
    encodedPayload
  );
  const ciphertextBase64 = arrayBufferToBase64(encryptedBuffer);

  const wrappedKeyBuffer = await subtle.wrapKey(
    "raw",
    aesKey,
    publicKey,
    { name: "RSA-OAEP" }
  );
  const wrappedKeyBase64 = arrayBufferToBase64(wrappedKeyBuffer);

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

async function unsealRecord(envelope, privateKey) {
  const wrappedKeyBuffer = base64ToArrayBuffer(envelope.wrappedKey);
  const aesKey = await subtle.unwrapKey(
    "raw",
    wrappedKeyBuffer,
    privateKey,
    { name: "RSA-OAEP" },
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );

  const iv = new Uint8Array(base64ToArrayBuffer(envelope.iv));
  const ciphertextBuffer = base64ToArrayBuffer(envelope.ciphertext);

  const decryptedBuffer = await subtle.decrypt(
    { name: "AES-GCM", iv },
    aesKey,
    ciphertextBuffer
  );

  const jsonString = new TextDecoder().decode(decryptedBuffer);
  return JSON.parse(jsonString);
}

async function verifyAuditChain(chain) {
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

    const calculatedHash = await computeChainHash(item.prevHash, item.ciphertext, item.timestamp);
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

// ---------------------------------------------------------------------------
// TEST RUNNER
// ---------------------------------------------------------------------------
async function runTestSuite() {
  console.log("============================================================");
  console.log("🔐 ZERO-KNOWLEDGE & TAMPER-EVIDENT CRYPTO VERIFICATION");
  console.log("============================================================");

  let passedTests = 0;
  const totalTests = 8;

  try {
    // 1. Key Generation
    const keyPair = await generateMasterKeyPair();
    if (!keyPair.publicKey || !keyPair.privateKey || !keyPair.publicKeySpkiBase64) {
      throw new Error("Keypair generation failed");
    }
    console.log("✔ [PASS 1/8] RSA-OAEP 2048-bit keypair generation & SPKI/PKCS8 export");
    passedTests++;

    // 2. Encryption and Decryption Roundtrip
    const originalSensitiveRecord = {
      orderId: "ORD-948271",
      customerName: "Alice Smith",
      creditCard: "4111-XXXX-XXXX-9923",
      donorRecord: { anonymous: true, amount: 25000 },
      timestamp: Date.now(),
    };

    const envelope = await sealRecord(originalSensitiveRecord, keyPair.publicKey);
    const decryptedRecord = await unsealRecord(envelope, keyPair.privateKey);

    if (JSON.stringify(decryptedRecord) !== JSON.stringify(originalSensitiveRecord)) {
      throw new Error("Decrypted record does not match original plaintext");
    }
    console.log("✔ [PASS 2/8] Client-side seal & unseal roundtrip (AES-256-GCM + RSA-OAEP)");
    passedTests++;

    // 3. 1-Byte Ciphertext Tampering
    let ciphertextTamperCaught = false;
    try {
      const tamperedCiphertextBytes = Buffer.from(envelope.ciphertext, "base64");
      // Flip the lowest bit of the first byte
      tamperedCiphertextBytes[0] ^= 0x01;
      const tamperedEnvelope = {
        ...envelope,
        ciphertext: tamperedCiphertextBytes.toString("base64"),
      };
      await unsealRecord(tamperedEnvelope, keyPair.privateKey);
    } catch {
      ciphertextTamperCaught = true;
    }
    if (!ciphertextTamperCaught) {
      throw new Error("FAILED: Tampered ciphertext was accepted without authentication error!");
    }
    console.log("✔ [PASS 3/8] 1-Byte Ciphertext Tampering triggers hard authentication failure");
    passedTests++;

    // 4. 1-Byte IV Tampering
    let ivTamperCaught = false;
    try {
      const tamperedIvBytes = Buffer.from(envelope.iv, "base64");
      tamperedIvBytes[0] ^= 0x01;
      const tamperedEnvelope = {
        ...envelope,
        iv: tamperedIvBytes.toString("base64"),
      };
      await unsealRecord(tamperedEnvelope, keyPair.privateKey);
    } catch {
      ivTamperCaught = true;
    }
    if (!ivTamperCaught) {
      throw new Error("FAILED: Tampered IV was accepted without authentication error!");
    }
    console.log("✔ [PASS 4/8] 1-Byte IV Tampering triggers hard authentication failure");
    passedTests++;

    // 5. 1-Byte Wrapped Key Tampering
    let keyTamperCaught = false;
    try {
      const tamperedKeyBytes = Buffer.from(envelope.wrappedKey, "base64");
      tamperedKeyBytes[5] ^= 0x01;
      const tamperedEnvelope = {
        ...envelope,
        wrappedKey: tamperedKeyBytes.toString("base64"),
      };
      await unsealRecord(tamperedEnvelope, keyPair.privateKey);
    } catch {
      keyTamperCaught = true;
    }
    if (!keyTamperCaught) {
      throw new Error("FAILED: Tampered Wrapped Key was accepted without unwrap error!");
    }
    console.log("✔ [PASS 5/8] 1-Byte Wrapped Key Tampering triggers hard authentication failure");
    passedTests++;

    // 6. SHA-256 Ledger Hash Chain Verification
    const block1 = await sealRecord({ index: 1, action: "INITIAL_DEPOSIT" }, keyPair.publicKey, GENESIS_PREV_HASH, 1700000001000);
    const block2 = await sealRecord({ index: 2, action: "TRANSFER" }, keyPair.publicKey, block1.recordHash, 1700000002000);
    const block3 = await sealRecord({ index: 3, action: "SETTLEMENT" }, keyPair.publicKey, block2.recordHash, 1700000003000);

    const validChain = [block1, block2, block3];
    const chainVerification = await verifyAuditChain(validChain);
    if (!chainVerification.valid) {
      throw new Error("Valid chain failed verification: " + chainVerification.reason);
    }
    console.log("✔ [PASS 6/8] SHA-256 Tamper-evident ledger hash chaining verifies unbroken chain");
    passedTests++;

    // 7. Historical Block Tamper Detection
    const tamperedChain = [
      block1,
      { ...block2, ciphertext: block2.ciphertext.slice(0, -4) + "AAAA" }, // Modified payload in block 2
      block3,
    ];
    const tamperedVerification = await verifyAuditChain(tamperedChain);
    if (tamperedVerification.valid) {
      throw new Error("FAILED: Tampered historical ledger record was not detected!");
    }
    console.log("✔ [PASS 7/8] Altered historical block in ledger breaks verification immediately");
    passedTests++;

    // 8. PBKDF2 (300,000 iterations) + AES-256-GCM Private Key Protection at Rest
    const passphrase = "correct-horse-battery-staple-zero-trust";
    const salt = cryptoObj.getRandomValues(new Uint8Array(16));
    const iv = cryptoObj.getRandomValues(new Uint8Array(12));
    const enc = new TextEncoder();

    const passwordKey = await subtle.importKey("raw", enc.encode(passphrase), "PBKDF2", false, ["deriveKey"]);
    const derivedAesKey = await subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 300000, hash: "SHA-256" },
      passwordKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );

    const encryptedPrivKey = await subtle.encrypt(
      { name: "AES-GCM", iv },
      derivedAesKey,
      enc.encode(keyPair.privateKeyPkcs8Base64)
    );

    const decryptedPrivKey = await subtle.decrypt(
      { name: "AES-GCM", iv },
      derivedAesKey,
      encryptedPrivKey
    );
    const recoveredKeyBase64 = new TextDecoder().decode(decryptedPrivKey);

    if (recoveredKeyBase64 !== keyPair.privateKeyPkcs8Base64) {
      throw new Error("PBKDF2 recovered key does not match original");
    }
    console.log("✔ [PASS 8/8] PBKDF2 (300,000 iterations) + AES-256-GCM key-at-rest encryption roundtrip");
    passedTests++;

    console.log("============================================================");
    console.log(`ALL ${passedTests}/${totalTests} CRYPTOGRAPHIC ASSERTS PASSED (100% Zero-Trust Compliant)`);
    console.log("============================================================");
    process.exit(0);
  } catch (error) {
    console.error("\n❌ TEST FAILED:", error);
    process.exit(1);
  }
}

runTestSuite();
