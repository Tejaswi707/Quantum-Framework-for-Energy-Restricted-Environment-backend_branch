"""
Test script to verify CPU metrics for Classical AES vs Quantum AES
Run this to see actual CPU consumption from both encryption methods
"""

import sys
import os
import pandas as pd
import time

# Add paths for imports
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '.')))

from classical_AES.aes_encrypt_column import aes_encrypt_column
from quantum_AES.aes_qkd_encrypt_column import aes_qkd_encrypt
from quantum_AES.qkd_key_manager import generate_qkd_key
from utils.metrics import measure
import os

# Load test dataset
print("=" * 70)
print("🔬 CPU METRICS TEST - Classical AES vs Quantum AES")
print("=" * 70)

# Create sample dataset
test_data = pd.DataFrame({
    'UserID': ['U001', 'U002', 'U003', 'U004', 'U005'] * 20,  # 100 rows
    'TotalSteps': [5000, 6500, 4200, 7100, 5800] * 20,
    'TotalDistance': [2.5, 3.1, 2.0, 3.8, 2.9] * 20,
    'Calories': [250, 320, 210, 380, 290] * 20
})

print(f"\n📊 Dataset Shape: {test_data.shape}")
print(f"📋 Columns: {test_data.columns.tolist()}")
print("\n" + test_data.head(3).to_string())

columns_to_encrypt = ['UserID', 'TotalSteps', 'TotalDistance', 'Calories']

# Test 1: Classical AES Encryption
print("\n" + "=" * 70)
print("🔐 TEST 1: CLASSICAL AES-256 ENCRYPTION")
print("=" * 70)

aes_key = os.urandom(16).hex()
print(f"\n⏳ Encrypting {test_data.shape[0]} rows with {len(columns_to_encrypt)} columns...")

start = time.time()
enc_df_aes, enc_time_aes, cpu_aes = measure(
    aes_encrypt_column,
    test_data.copy(),
    columns_to_encrypt,
    aes_key
)
total_time_aes = time.time() - start

print(f"\n✅ Classical AES Results:")
print(f"   ⏱️  Encryption Time: {enc_time_aes:.4f} seconds")
print(f"   💻 CPU Usage: {cpu_aes:.2f}%")
print(f"   📈 Total Time (with overhead): {total_time_aes:.4f} seconds")
print(f"   🔒 Encrypted Shape: {enc_df_aes.shape}")
print(f"\n   First encrypted row sample:")
print(f"   UserID (encrypted): {enc_df_aes.iloc[0]['UserID'][:50]}...")

# Test 2: Quantum AES Encryption
print("\n" + "=" * 70)
print("🌐 TEST 2: QUANTUM KQD-AES ENCRYPTION")
print("=" * 70)

print(f"\n⏳ Generating QKD key using BB84 Protocol...")
qkd_start = time.time()
qkd_key, error_rate, detected = generate_qkd_key(eavesdrop=False)
qkd_keygen_time = time.time() - qkd_start

print(f"   ✅ QKD Key Generated")
print(f"   ⏱️  Key Generation Time: {qkd_keygen_time:.4f} seconds")
print(f"   📊 QBER (Quantum Bit Error Rate): {error_rate:.2f}%")
print(f"   🕵️  Eve Detected: {detected}")

print(f"\n⏳ Encrypting {test_data.shape[0]} rows with {len(columns_to_encrypt)} columns...")

start = time.time()
enc_df_qkd, enc_time_qkd, cpu_qkd = measure(
    aes_qkd_encrypt,
    test_data.copy(),
    columns_to_encrypt,
    qkd_key
)
total_time_qkd = time.time() - start

print(f"\n✅ Quantum AES Results:")
print(f"   ⏱️  Encryption Time: {enc_time_qkd:.4f} seconds")
print(f"   💻 CPU Usage: {cpu_qkd:.2f}%")
print(f"   📈 Total Time (with overhead): {total_time_qkd:.4f} seconds")
print(f"   🔒 Encrypted Shape: {enc_df_qkd.shape}")
print(f"\n   First encrypted row sample:")
print(f"   UserID (encrypted): {enc_df_qkd.iloc[0]['UserID'][:50]}...")

# Comparison
print("\n" + "=" * 70)
print("📊 PERFORMANCE COMPARISON")
print("=" * 70)

print(f"\n⏱️  ENCRYPTION TIME COMPARISON:")
print(f"   Classical AES: {enc_time_aes:.4f}s")
print(f"   Quantum AES:   {enc_time_qkd:.4f}s")
print(f"   Difference:    {abs(enc_time_qkd - enc_time_aes):.4f}s ({((enc_time_qkd - enc_time_aes) / enc_time_aes * 100):.1f}%)")

print(f"\n💻 CPU USAGE COMPARISON:")
print(f"   Classical AES: {cpu_aes:.2f}%")
print(f"   Quantum AES:   {cpu_qkd:.2f}%")
print(f"   Difference:    {abs(cpu_qkd - cpu_aes):.2f}%")

if cpu_qkd > cpu_aes:
    print(f"   ✅ Quantum AES uses {cpu_qkd - cpu_aes:.2f}% MORE CPU (expected - BB84 protocol overhead)")
else:
    print(f"   ⚠️  Quantum AES uses {cpu_aes - cpu_qkd:.2f}% LESS CPU (classical AES may be more intensive)")

print("\n" + "=" * 70)
print("✨ TEST COMPLETE")
print("=" * 70)
