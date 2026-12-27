#!/usr/bin/env bash
# ==============================================================================
# ZERO-TRUST HOST FIREWALL LOCKDOWN SCRIPT ($0 Cost)
#
# Threat Model:
# 1. Blocks ALL unsolicited public inbound packets (TCP/UDP).
# 2. Silently drops all ICMP ping / traceroute scans (stealth / dark node).
# 3. Permits administrative access ONLY via authenticated Tailscale / WireGuard mesh (tailscale0).
# 4. Enforces strict loopback (127.0.0.1) communication for local Docker containers.
# ==============================================================================

set -euo pipefail

echo "=========================================================="
echo "🛡️  INITIATING ZERO-TRUST HOST FIREWALL LOCKDOWN"
echo "=========================================================="

if [[ $EUID -ne 0 ]]; then
   echo "[-] This script must be executed as root (sudo)." 
   exit 1
fi

# Ensure UFW / iptables is present
if ! command -v ufw &> /dev/null; then
    echo "[*] Installing ufw..."
    apt-get update -qq && apt-get install -y -qq ufw iptables
fi

echo "[*] Resetting UFW to default clean state..."
ufw --force reset

echo "[*] Configuring Zero-Trust Default Policies..."
# Drop ALL inbound traffic by default
ufw default deny incoming
# Allow outbound traffic (required for cloudflared tunnel outbound tunnel handshake)
ufw default allow outgoing
# Drop routed traffic
ufw default deny routed

echo "[*] Securing Loopback Interface (127.0.0.1)..."
ufw allow in on lo to 127.0.0.1
ufw allow out on lo to 127.0.0.1

echo "[*] Permitting Private Mesh Admin Interface (Tailscale / WireGuard)..."
# Permit inbound admin SSH and management ONLY through tailscale0 / wg0
if ip link show tailscale0 &> /dev/null; then
    ufw allow in on tailscale0 to any port 22 proto tcp comment 'SSH via Tailscale mesh only'
    ufw allow in on tailscale0 to any comment 'Tailscale mesh admin traffic'
    echo "[+] Authorized tailscale0 interface."
fi

if ip link show wg0 &> /dev/null; then
    ufw allow in on wg0 to any port 22 proto tcp comment 'SSH via WireGuard mesh only'
    ufw allow in on wg0 to any comment 'WireGuard mesh traffic'
    echo "[+] Authorized wg0 interface."
fi

echo "[*] Disabling ICMP Ping & Discovery (Dark Host Cloaking)..."
# Modify /etc/ufw/before.rules to drop ICMP echo requests
BEFORE_RULES="/etc/ufw/before.rules"
if [[ -f "$BEFORE_RULES" ]]; then
    sed -i 's/-A ufw-before-input -p icmp --icmp-type echo-request -j ACCEPT/-A ufw-before-input -p icmp --icmp-type echo-request -j DROP/g' "$BEFORE_RULES"
fi

# Block broadcast and multicast probes
iptables -A INPUT -m pkttype --pkt-type broadcast -j DROP || true
iptables -A INPUT -m pkttype --pkt-type multicast -j DROP || true

echo "[*] Enabling UFW firewall..."
ufw --force enable

echo "=========================================================="
echo "✅ HOST LOCKDOWN COMPLETE"
echo "   - Inbound Public Ports: 0 open (All TCP/UDP DROP)"
echo "   - ICMP / Ping Scan: SILENT DROP (Node is stealth)"
echo "   - Admin Access: Encrypted Tailscale/WireGuard interface only"
echo "   - Public Traffic: Outbound-only Cloudflare Tunnel"
echo "=========================================================="
ufw status verbose
