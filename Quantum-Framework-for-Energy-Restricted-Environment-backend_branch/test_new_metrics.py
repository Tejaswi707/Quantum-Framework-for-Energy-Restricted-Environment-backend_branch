"""
Test CPU measurement with new metrics function
"""
import os
import pandas as pd

from classical_AES.aes_encrypt_column import aes_encrypt_column
from classical_AES.aes_decrypt_column import aes_decrypt_column
from quantum_AES.qkd_key_manager import generate_qkd_key
from quantum_AES.aes_qkd_encrypt_column import aes_qkd_encrypt
from quantum_AES.aes_qkd_decrypt_column import aes_qkd_decrypt
from utils.metrics import measure

# Create test data
test_data = pd.DataFrame({
    'UserID': ['U001', 'U002'] * 100,  # 200 rows
    'Steps': [5000, 6500] * 100,
    'Distance': [2.5, 3.1] * 100,
    'Calories': [250, 320] * 100
})

cols = ['UserID', 'Steps', 'Distance', 'Calories']

print("=" * 70)
print("CPU MEASUREMENT WITH NEW METRICS FUNCTION")
print("=" * 70)

# Test Classical AES
print("\n🔐 CLASSICAL AES:")
print("-" * 70)

aes_key = os.urandom(16).hex()

enc_data, enc_time, cpu_enc = measure(aes_encrypt_column, test_data.copy(), cols, aes_key)
print(f"Encryption: {enc_time:.4f}s | CPU: {cpu_enc:.4f}%")

dec_data, dec_time, cpu_dec = measure(aes_decrypt_column, enc_data.copy(), cols, aes_key)
print(f"Decryption: {dec_time:.4f}s | CPU: {cpu_dec:.4f}%")

avg_aes = (cpu_enc + cpu_dec) / 2
print(f"Average CPU: {avg_aes:.4f}%")

# Test Quantum AES
print("\n🌐 QUANTUM AES:")
print("-" * 70)

qkd_key, error, detected = generate_qkd_key(eavesdrop=False)

enc_data_q, enc_time_q, cpu_enc_q = measure(aes_qkd_encrypt, test_data.copy(), cols, qkd_key)
print(f"Encryption: {enc_time_q:.4f}s | CPU: {cpu_enc_q:.4f}%")

dec_data_q, dec_time_q, cpu_dec_q = measure(aes_qkd_decrypt, enc_data_q.copy(), cols, qkd_key)
print(f"Decryption: {dec_time_q:.4f}s | CPU: {cpu_dec_q:.4f}%")

avg_qkd = (cpu_enc_q + cpu_dec_q) / 2
print(f"Average CPU: {avg_qkd:.4f}%")

# Comparison
print("\n" + "=" * 70)
print("COMPARISON:")
print("=" * 70)
print(f"Classical AES Avg: {avg_aes:.4f}%")
print(f"Quantum AES Avg:   {avg_qkd:.4f}%")
print(f"Difference:        {abs(avg_aes - avg_qkd):.4f}%")

if avg_qkd < avg_aes and avg_aes > 0:
    print(f"✅ Quantum uses {avg_aes - avg_qkd:.4f}% LESS CPU")
elif avg_qkd > avg_aes and avg_aes > 0:
    print(f"⚠️  Quantum uses {avg_qkd - avg_aes:.4f}% MORE CPU")
else:
    print(f"📊 Both showing low CPU values - testing with measure() function")
