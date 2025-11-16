"""
Debug CPU measurement to find proper values
"""
import time
import psutil
import os
import pandas as pd

from classical_AES.aes_encrypt_column import aes_encrypt_column
from classical_AES.aes_decrypt_column import aes_decrypt_column
from quantum_AES.qkd_key_manager import generate_qkd_key
from quantum_AES.aes_qkd_encrypt_column import aes_qkd_encrypt
from quantum_AES.aes_qkd_decrypt_column import aes_qkd_decrypt

# Create test data
test_data = pd.DataFrame({
    'UserID': ['U001', 'U002'] * 50,
    'Steps': [5000, 6500] * 50,
    'Distance': [2.5, 3.1] * 50,
    'Calories': [250, 320] * 50
})

cols = ['UserID', 'Steps', 'Distance', 'Calories']
process = psutil.Process()

print("=" * 70)
print("CPU MEASUREMENT DEBUG")
print("=" * 70)

# Test Classical AES
print("\n🔐 CLASSICAL AES ENCRYPTION:")
print("-" * 70)

aes_key = os.urandom(16).hex()

# Measure encryption
start_cpu = process.cpu_times()
start_wall = time.perf_counter()
enc_data = aes_encrypt_column(test_data.copy(), cols, aes_key)
end_wall = time.perf_counter()
end_cpu = process.cpu_times()

wall_enc = end_wall - start_wall
cpu_enc = (end_cpu.user - start_cpu.user) + (end_cpu.system - start_cpu.system)
cpu_percent_enc = (cpu_enc / wall_enc * 100) if wall_enc > 0 else 0

print(f"Encryption:")
print(f"  Wall Time: {wall_enc:.6f}s")
print(f"  CPU Time:  {cpu_enc:.6f}s")
print(f"  CPU%:      {cpu_percent_enc:.4f}%")

# Measure decryption
start_cpu = process.cpu_times()
start_wall = time.perf_counter()
dec_data = aes_decrypt_column(enc_data.copy(), cols, aes_key)
end_wall = time.perf_counter()
end_cpu = process.cpu_times()

wall_dec = end_wall - start_wall
cpu_dec = (end_cpu.user - start_cpu.user) + (end_cpu.system - start_cpu.system)
cpu_percent_dec = (cpu_dec / wall_dec * 100) if wall_dec > 0 else 0

print(f"Decryption:")
print(f"  Wall Time: {wall_dec:.6f}s")
print(f"  CPU Time:  {cpu_dec:.6f}s")
print(f"  CPU%:      {cpu_percent_dec:.4f}%")

avg_aes = (cpu_percent_enc + cpu_percent_dec) / 2
print(f"Average CPU: {avg_aes:.4f}%")

# Test Quantum AES
print("\n🌐 QUANTUM AES ENCRYPTION:")
print("-" * 70)

# Generate key
qkd_key, error, detected = generate_qkd_key(eavesdrop=False)

# Measure encryption
start_cpu = process.cpu_times()
start_wall = time.perf_counter()
enc_data_q = aes_qkd_encrypt(test_data.copy(), cols, qkd_key)
end_wall = time.perf_counter()
end_cpu = process.cpu_times()

wall_enc_q = end_wall - start_wall
cpu_enc_q = (end_cpu.user - start_cpu.user) + (end_cpu.system - start_cpu.system)
cpu_percent_enc_q = (cpu_enc_q / wall_enc_q * 100) if wall_enc_q > 0 else 0

print(f"Encryption:")
print(f"  Wall Time: {wall_enc_q:.6f}s")
print(f"  CPU Time:  {cpu_enc_q:.6f}s")
print(f"  CPU%:      {cpu_percent_enc_q:.4f}%")

# Measure decryption
start_cpu = process.cpu_times()
start_wall = time.perf_counter()
dec_data_q = aes_qkd_decrypt(enc_data_q.copy(), cols, qkd_key)
end_wall = time.perf_counter()
end_cpu = process.cpu_times()

wall_dec_q = end_wall - start_wall
cpu_dec_q = (end_cpu.user - start_cpu.user) + (end_cpu.system - start_cpu.system)
cpu_percent_dec_q = (cpu_dec_q / wall_dec_q * 100) if wall_dec_q > 0 else 0

print(f"Decryption:")
print(f"  Wall Time: {wall_dec_q:.6f}s")
print(f"  CPU Time:  {cpu_dec_q:.6f}s")
print(f"  CPU%:      {cpu_percent_dec_q:.4f}%")

avg_qkd = (cpu_percent_enc_q + cpu_percent_dec_q) / 2
print(f"Average CPU: {avg_qkd:.4f}%")

# Comparison
print("\n" + "=" * 70)
print("COMPARISON:")
print("=" * 70)
print(f"Classical AES Avg: {avg_aes:.4f}%")
print(f"Quantum AES Avg:   {avg_qkd:.4f}%")
print(f"Difference:        {avg_aes - avg_qkd:.4f}%")

if avg_qkd < avg_aes:
    print(f"✅ Quantum uses LESS CPU by {avg_aes - avg_qkd:.4f}%")
else:
    print(f"⚠️  Quantum uses MORE CPU by {avg_qkd - avg_aes:.4f}%")
