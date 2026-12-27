# 5-Minute Zero-Trust, Dark-Network & Zero-Knowledge Activation Guide

This protocol establishes a hardened security baseline with **$0 infrastructure cost**, eliminating public IP exposure, warding off port scanning, and guaranteeing that zero plaintext sensitive data reaches backend databases.

---

## ⏱️ Step 1: Zero-Port Origin Cloaking via Cloudflare Tunnel ($0 Free Tier)

Cloudflare Tunnel creates an outbound-only lightweight connector (`cloudflared`) from your server to Cloudflare's global edge network. Your host needs **zero open inbound ports** in your router or cloud security group.

1. **Install cloudflared**:
   ```bash
   # Debian / Ubuntu
   curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
   sudo dpkg -i cloudflared.deb
   ```
2. **Authenticate with Cloudflare (Free Account)**:
   ```bash
   cloudflared tunnel login
   ```
3. **Create the Stealth Tunnel**:
   ```bash
   cloudflared tunnel create zero-trust-core-tunnel
   ```
   *Note the Tunnel UUID and path to your `credentials.json`.*
4. **Link your DNS to the Tunnel**:
   ```bash
   cloudflared tunnel route dns zero-trust-core-tunnel secure.yourdomain.com
   ```
5. **Run via Docker Compose**:
   Copy the generated JSON credentials file into `infra/dark-network/credentials.json` and launch:
   ```bash
   docker compose -f infra/dark-network/docker-compose.dark.yml up -d
   ```

---

## 🛡️ Step 2: Mesh Admin Access with Tailscale ($0 Free Tier)

Lock out public SSH and expose admin dashboards strictly over an encrypted, peer-to-peer WireGuard mesh.

1. **Install Tailscale on the Host**:
   ```bash
   curl -fsSL https://tailscale.com/install.sh | sh
   sudo tailscale up --ssh
   ```
2. **Execute Host Firewall Lockdown**:
   ```bash
   sudo chmod +x infra/dark-network/firewall-lockdown.sh
   sudo ./infra/dark-network/firewall-lockdown.sh
   ```
   *Result*:
   - Public ping (ICMP) $\rightarrow$ Silently dropped.
   - Public port scan (Nmap) $\rightarrow$ 100% filtered / 0 ports open.
   - Admin SSH $\rightarrow$ Accessible strictly via `ssh user@<tailscale-machine-name>`.

---

## 🔑 Step 3: Hardware Passkey / WebAuthn 2FA Integration ($0 Cost)

1. Enforce WebAuthn / FIDO2 authentication for dashboard and admin routes using the browser's native `navigator.credentials.create()` and `navigator.credentials.get()`.
2. Cloudflare Zero Trust Access (Free up to 50 users) can also be placed in front of `secure.yourdomain.com/admin`:
   - Go to **Cloudflare Zero Trust Dashboard** $\rightarrow$ **Access** $\rightarrow$ **Applications**.
   - Create an application for `secure.yourdomain.com`.
   - Add policy requiring Passkey / FIDO2 hardware token or Work Email OTP.

---

## 🧪 Step 4: Cryptographic Integrity Verification

Verify your client-side encryption, 1-byte tamper detection, and ledger hash continuity before going live:

```bash
node tests/test_zero_knowledge.mjs
```

Expected result:
```
============================================================
🔐 ZERO-KNOWLEDGE & TAMPER-EVIDENT CRYPTO VERIFICATION
============================================================
✔ [PASS] RSA-OAEP 2048-bit keypair generation & SPKI/PKCS8 export
✔ [PASS] Client-side seal & unseal roundtrip (AES-256-GCM + RSA-OAEP)
✔ [PASS] 1-Byte Ciphertext Tampering triggers hard authentication failure
✔ [PASS] 1-Byte IV Tampering triggers hard authentication failure
✔ [PASS] 1-Byte Wrapped Key Tampering triggers hard authentication failure
✔ [PASS] SHA-256 Tamper-evident ledger hash chaining verifies unbroken chain
✔ [PASS] Altered historical block hash in ledger breaks verification immediately
✔ [PASS] PBKDF2 (300,000 iterations) + AES-256-GCM key-at-rest encryption roundtrip
============================================================
ALL 8 CRYPTOGRAPHIC ASSERTS PASSED (100% Zero-Trust Compliant)
============================================================
```
