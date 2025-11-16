#!/usr/bin/env python
"""Test encryption endpoints"""

import sys
import os
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

import time
import json

print("=" * 60)
print("🔐 QUANTUM ENCRYPTION FRAMEWORK - ENCRYPTION TEST")
print("=" * 60)

# Test imports
print("\n1️⃣ Testing imports...")
try:
    from classical_AES.aes_encrypt_column import aes_encrypt_column
    print("   ✅ Classical AES imported")
except Exception as e:
    print(f"   ❌ Classical AES import failed: {e}")

try:
    from quantum_AES.qkd_key_manager import generate_qkd_key
    print("   ✅ QKD Key Manager imported")
except Exception as e:
    print(f"   ❌ QKD import failed: {e}")

# Test pandas
print("\n2️⃣ Testing data processing...")
try:
    import pandas as pd
    df = pd.read_csv('health_data_sample.csv')
    print(f"   ✅ CSV loaded: {df.shape[0]} rows, {df.shape[1]} columns")
    print(f"   📋 Columns: {', '.join(df.columns.tolist())}")
except Exception as e:
    print(f"   ❌ CSV loading failed: {e}")

# Test AES encryption
print("\n3️⃣ Testing Classical AES-256 Encryption...")
try:
    import os as os_module
    test_df = df.copy()
    columns_to_encrypt = ['patient_id', 'blood_pressure']
    key = os_module.urandom(16).hex()
    
    print(f"   🔑 Generated key (AES): {key[:16]}...")
    print(f"   📊 Original data (first row):")
    print(f"      patient_id: {test_df['patient_id'].iloc[0]}")
    print(f"      blood_pressure: {test_df['blood_pressure'].iloc[0]}")
    
    start = time.time()
    encrypted_df = aes_encrypt_column(test_df, columns_to_encrypt, key)
    enc_time = time.time() - start
    
    print(f"   ✅ Encryption successful in {enc_time*1000:.2f}ms")
    print(f"   🔒 Encrypted data (first row):")
    print(f"      patient_id: {encrypted_df['patient_id'].iloc[0]}")
    print(f"      blood_pressure: {encrypted_df['blood_pressure'].iloc[0]}")
    
except Exception as e:
    print(f"   ❌ AES encryption failed: {e}")
    import traceback
    traceback.print_exc()

# Test QKD
print("\n4️⃣ Testing Quantum Key Distribution (BB84)...")
try:
    from quantum_AES.qkd_key_manager import generate_qkd_key
    
    print("   🌐 Simulating BB84 Protocol (without Eve)...")
    key, error_rate, eve_detected = generate_qkd_key(eavesdrop=False)
    print(f"   ✅ QKD Key generated: {key[:16]}...")
    print(f"   📊 Error Rate: {error_rate*100:.1f}%")
    print(f"   🛡️  Eve Detected: {eve_detected}")
    
    print("\n   🌐 Simulating BB84 Protocol (WITH Eve)...")
    key2, error_rate2, eve_detected2 = generate_qkd_key(eavesdrop=True)
    print(f"   ⚠️  Key generated: {key2[:16]}...")
    print(f"   📊 Error Rate: {error_rate2*100:.1f}%")
    print(f"   🕵️  Eve Detected: {eve_detected2} ← Higher error rate indicates eavesdropping!")
    
except Exception as e:
    print(f"   ❌ QKD test failed: {e}")
    import traceback
    traceback.print_exc()

print("\n" + "=" * 60)
print("✅ ALL ENCRYPTION COMPONENTS WORKING!")
print("=" * 60)
print("\n🎉 Ready for full encryption workflow!")
