"""
Test script to verify CPU metrics for Classical AES vs Quantum AES
Based on actual logic from demo files
"""

import sys
import os
import pandas as pd
import time

# Add paths for imports
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '.')))

from classical_AES.aes_encrypt_column import aes_encrypt_column
from classical_AES.aes_decrypt_column import aes_decrypt_column
from quantum_AES.qkd_key_manager import generate_qkd_key
from quantum_AES.aes_qkd_encrypt_column import aes_qkd_encrypt
from quantum_AES.aes_qkd_decrypt_column import aes_qkd_decrypt
from utils.metrics import measure

# Load actual dataset
print("=" * 80)
print("🔬 CPU METRICS TEST - Classical AES vs Quantum AES (QKD)")
print("=" * 80)

# Create sample dataset (similar to health data)
test_data = pd.DataFrame({
    'UserID': ['U001', 'U002', 'U003', 'U004', 'U005'] * 50,  # 250 rows
    'TotalSteps': [5000, 6500, 4200, 7100, 5800] * 50,
    'TotalDistance': [2.5, 3.1, 2.0, 3.8, 2.9] * 50,
    'Calories': [250, 320, 210, 380, 290] * 50
})

print(f"\n📊 Dataset Information:")
print(f"   Shape: {test_data.shape}")
print(f"   Columns: {test_data.columns.tolist()}")

columns_to_encrypt = ['UserID', 'TotalSteps', 'TotalDistance', 'Calories']

# ============================================================================
# TEST 1: CLASSICAL AES ONLY (from demo_aes_plain.py logic)
# ============================================================================
print("\n" + "=" * 80)
print("🔐 TEST 1: CLASSICAL AES-256 ENCRYPTION (Plain)")
print("=" * 80)

aes_key = os.urandom(16).hex()
print(f"\n[AES] Generated key (16 bytes): {aes_key[:32]}...")

print(f"\n⏳ Encrypting {test_data.shape[0]} rows with {len(columns_to_encrypt)} columns...")
start_total = time.time()

enc_df, enc_time, cpu_enc = measure(
    aes_encrypt_column,
    test_data.copy(),
    columns_to_encrypt,
    aes_key
)
print(f"✅ Encrypted in {enc_time:.4f}s | CPU: {cpu_enc:.2f}%")

print(f"\n⏳ Decrypting {enc_df.shape[0]} rows...")
dec_df, dec_time, cpu_dec = measure(
    aes_decrypt_column,
    enc_df.copy(),
    columns_to_encrypt,
    aes_key
)
print(f"✅ Decrypted in {dec_time:.4f}s | CPU: {cpu_dec:.2f}%")

total_aes_time = time.time() - start_total
avg_cpu_aes = (cpu_enc + cpu_dec) / 2

print(f"\n📊 Classical AES Results:")
print(f"   Total Time: {enc_time + dec_time:.4f}s (wall clock: {total_aes_time:.4f}s)")
print(f"   Average CPU: {avg_cpu_aes:.2f}%")
print(f"   Status: ✅ Simple, Direct encryption (Key shared openly)")

# ============================================================================
# TEST 2: QUANTUM AES WITH QKD (from demo_aes_qkd.py logic)
# ============================================================================
print("\n" + "=" * 80)
print("🌐 TEST 2: QUANTUM AES WITH QKD (BB84 Protocol)")
print("=" * 80)

# Case 2a: With Eve (Eavesdropping)
print("\n📡 Case 2a: QKD WITH EAVESDROPPING (Eve Present)")
print("-" * 80)

print(f"\n⏳ Generating QKD key with BB84 protocol (with Eve)...")
qkd_start = time.time()
key_eve, error_eve, detected_eve = generate_qkd_key(eavesdrop=True)
qkd_gen_time_eve = time.time() - qkd_start

print(f"✅ QKD Key Generated in {qkd_gen_time_eve:.4f}s")
print(f"   QBER (Quantum Bit Error Rate): {error_eve:.2f}%")
print(f"   Eavesdropping Detected: {detected_eve}")

if detected_eve:
    print(f"\n⚠️  EAVESDROPPING DETECTED! Key discarded - No encryption performed")
    enc_time_eve = dec_time_eve = cpu_enc_eve = cpu_dec_eve = 0
    avg_cpu_qkd_eve = 0
else:
    print(f"\n⏳ Encrypting {test_data.shape[0]} rows...")
    enc_df_eve, enc_time_eve, cpu_enc_eve = measure(
        aes_qkd_encrypt,
        test_data.copy(),
        columns_to_encrypt,
        key_eve
    )
    print(f"✅ Encrypted in {enc_time_eve:.4f}s | CPU: {cpu_enc_eve:.2f}%")
    
    print(f"\n⏳ Decrypting...")
    dec_df_eve, dec_time_eve, cpu_dec_eve = measure(
        aes_qkd_decrypt,
        enc_df_eve.copy(),
        columns_to_encrypt,
        key_eve
    )
    print(f"✅ Decrypted in {dec_time_eve:.4f}s | CPU: {cpu_dec_eve:.2f}%")
    avg_cpu_qkd_eve = (cpu_enc_eve + cpu_dec_eve) / 2

# Case 2b: Without Eve (Secure)
print("\n📡 Case 2b: QKD WITHOUT EAVESDROPPING (Secure Channel)")
print("-" * 80)

print(f"\n⏳ Generating QKD key with BB84 protocol (secure)...")
qkd_start = time.time()
key_secure, error_secure, detected_secure = generate_qkd_key(eavesdrop=False)
qkd_gen_time_secure = time.time() - qkd_start

print(f"✅ QKD Key Generated in {qkd_gen_time_secure:.4f}s")
print(f"   QBER (Quantum Bit Error Rate): {error_secure:.2f}%")
print(f"   Eavesdropping Detected: {detected_secure}")

print(f"\n⏳ Encrypting {test_data.shape[0]} rows...")
start_total_qkd = time.time()
enc_df_qkd, enc_time_qkd, cpu_enc_qkd = measure(
    aes_qkd_encrypt,
    test_data.copy(),
    columns_to_encrypt,
    key_secure
)
print(f"✅ Encrypted in {enc_time_qkd:.4f}s | CPU: {cpu_enc_qkd:.2f}%")

print(f"\n⏳ Decrypting...")
dec_df_qkd, dec_time_qkd, cpu_dec_qkd = measure(
    aes_qkd_decrypt,
    enc_df_qkd.copy(),
    columns_to_encrypt,
    key_secure
)
print(f"✅ Decrypted in {dec_time_qkd:.4f}s | CPU: {cpu_dec_qkd:.2f}%")

total_qkd_time = time.time() - start_total_qkd
avg_cpu_qkd = (cpu_enc_qkd + cpu_dec_qkd) / 2

print(f"\n📊 Quantum AES (Secure) Results:")
print(f"   Total Time: {enc_time_qkd + dec_time_qkd:.4f}s (wall clock: {total_qkd_time:.4f}s)")
print(f"   Average CPU: {avg_cpu_qkd:.2f}%")
print(f"   Status: ✅ Quantum-secure with BB84 protocol")

# ============================================================================
# COMPARISON
# ============================================================================
print("\n" + "=" * 80)
print("📊 PERFORMANCE COMPARISON")
print("=" * 80)

print(f"\n1️⃣  CLASSICAL AES (Plain) vs QUANTUM AES (Secure):")
print(f"   {'Metric':<30} | {'Classical AES':<20} | {'Quantum AES':<20}")
print(f"   {'-'*30}-+-{'-'*20}-+-{'-'*20}")
print(f"   {'Encryption Time':<30} | {enc_time:<20.4f}s | {enc_time_qkd:<20.4f}s")
print(f"   {'Decryption Time':<30} | {dec_time:<20.4f}s | {dec_time_qkd:<20.4f}s")
print(f"   {'Total Time':<30} | {enc_time + dec_time:<20.4f}s | {enc_time_qkd + dec_time_qkd:<20.4f}s")
print(f"   {'Encryption CPU Usage':<30} | {cpu_enc:<20.2f}% | {cpu_enc_qkd:<20.2f}%")
print(f"   {'Decryption CPU Usage':<30} | {cpu_dec:<20.2f}% | {cpu_dec_qkd:<20.2f}%")
print(f"   {'Average CPU Usage':<30} | {avg_cpu_aes:<20.2f}% | {avg_cpu_qkd:<20.2f}%")

print(f"\n2️⃣  QKD KEY GENERATION OVERHEAD:")
print(f"   QKD Key Gen Time (with Eve):   {qkd_gen_time_eve:.4f}s")
print(f"   QKD Key Gen Time (secure):     {qkd_gen_time_secure:.4f}s")
print(f"   QBER with Eve:                 {error_eve:.2f}%")
print(f"   QBER Secure:                   {error_secure:.2f}%")

print(f"\n3️⃣  CPU EFFICIENCY:")
if avg_cpu_qkd != 0:
    cpu_diff = avg_cpu_qkd - avg_cpu_aes
    cpu_percent = (cpu_diff / avg_cpu_aes * 100) if avg_cpu_aes > 0 else 0
    if cpu_diff > 0:
        print(f"   ✅ Quantum AES uses {cpu_diff:.2f}% MORE CPU ({cpu_percent:.1f}% increase)")
    else:
        print(f"   📊 Quantum AES uses {abs(cpu_diff):.2f}% LESS CPU ({abs(cpu_percent):.1f}% decrease)")
else:
    print(f"   ⚠️  Eve detected - no encryption performed in quantum case")

print("\n" + "=" * 80)
print("✨ TEST COMPLETE")
print("=" * 80)
