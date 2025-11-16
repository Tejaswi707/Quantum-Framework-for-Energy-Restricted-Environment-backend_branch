import random
import hashlib
import time

def bb84_key_exchange(num_bits=256, eavesdrop=False):
    """
    BB84 Quantum Key Distribution Protocol Simulation
    Simulates quantum channel operations and key sifting
    """
    # Alice generates random bits and random bases for photon encoding
    alice_bits = [random.randint(0, 1) for _ in range(num_bits)]
    alice_bases = [random.randint(0, 1) for _ in range(num_bits)]
    
    if eavesdrop:
        # Eve intercepts and measures the quantum bits
        eve_bases = [random.randint(0, 1) for _ in range(num_bits)]
        bob_bases = [random.randint(0, 1) for _ in range(num_bits)]
        bob_bits = []
        
        # Eve's measurement introduces errors
        for i in range(num_bits):
            if eve_bases[i] == alice_bases[i]:
                eve_bit = alice_bits[i]
            else:
                eve_bit = random.randint(0, 1)
            
            # Bob receives Eve's corrupted bits
            if bob_bases[i] == eve_bases[i]:
                bob_bits.append(eve_bit)
            else:
                bob_bits.append(random.randint(0, 1))
    else:
        # Bob directly receives Alice's bits through quantum channel
        bob_bases = [random.randint(0, 1) for _ in range(num_bits)]
        bob_bits = [alice_bits[i] if alice_bases[i] == bob_bases[i] else random.randint(0, 1)
                    for i in range(num_bits)]
    
    # Basis sifting: keep only bits where Alice and Bob used the same basis
    sifted_alice = []
    sifted_bob = []
    for i in range(num_bits):
        if alice_bases[i] == bob_bases[i]:
            sifted_alice.append(alice_bits[i])
            sifted_bob.append(bob_bits[i])
    
    # Calculate QBER (Quantum Bit Error Rate)
    error_count = sum(a != b for a, b in zip(sifted_alice, sifted_bob))
    error_rate = (error_count / max(1, len(sifted_alice))) * 100
    
    # Generate final key from sifted bits
    if len(sifted_alice) >= 16:
        key_bits = sifted_alice[:16]
    else:
        # Fallback if not enough bits survived sifting
        key_bits = sifted_alice + [random.randint(0, 1) for _ in range(16 - len(sifted_alice))]
    
    # Convert bit array to bytes
    key_int = int("".join(str(b) for b in key_bits), 2)
    key_bytes = key_int.to_bytes(16, 'big')
    
    return key_bytes, round(error_rate, 2)
