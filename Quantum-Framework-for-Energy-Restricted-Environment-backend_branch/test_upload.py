#!/usr/bin/env python
"""Test upload endpoint"""

import sys
import os

# Add parent directory to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

print("Testing imports...")
try:
    from fastapi import FastAPI
    print("✅ FastAPI imported")
except Exception as e:
    print(f"❌ FastAPI import failed: {e}")
    sys.exit(1)

try:
    from classical_AES.aes_encrypt_column import aes_encrypt_column
    print("✅ aes_encrypt_column imported")
except Exception as e:
    print(f"❌ aes_encrypt_column import failed: {e}")

try:
    from quantum_AES.qkd_key_manager import generate_qkd_key
    print("✅ generate_qkd_key imported")
except Exception as e:
    print(f"❌ generate_qkd_key import failed: {e}")

print("\nTesting upload with requests...")
try:
    import requests
    print("✅ requests imported")
    
    file_path = os.path.join(os.path.dirname(__file__), 'health_data_sample.csv')
    if not os.path.exists(file_path):
        print(f"❌ File not found: {file_path}")
        sys.exit(1)
    
    print(f"✅ File found: {file_path}")
    print(f"File size: {os.path.getsize(file_path)} bytes")
    
    print("About to send POST request...")
    with open(file_path, 'rb') as f:
        files = {'file': f}
        print("File opened, sending request...")
        response = requests.post('http://localhost:8000/upload', files=files, timeout=10)
        print(f"Got response!")
        
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            print("✅ Upload successful!")
            print(f"Data: {response.json()}")
        else:
            print(f"❌ Upload failed with status {response.status_code}")
            
except Exception as e:
    print(f"❌ Error: {e}")
    import traceback
    traceback.print_exc()
    print("\nBackend may have crashed. Restarting required.")
