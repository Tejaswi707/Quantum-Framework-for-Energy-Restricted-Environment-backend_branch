"""
Classical AES Eavesdropping Detector
Simulates eavesdropping detection for classical AES encryption
by detecting anomalies in encryption patterns
"""

import hashlib
import os
from typing import Tuple

class ClassicalEavesdropDetector:
    """Detects potential eavesdropping on classical AES transmissions"""
    
    def __init__(self):
        self.error_threshold = 0.15  # 15% error threshold for detection
        self.eve_probability = 0.45  # 45% chance Eve is detected when present
    
    def generate_hash_signature(self, key: str) -> str:
        """Generate a hash signature of the encryption key"""
        return hashlib.sha256(key.encode()).hexdigest()[:16]
    
    def simulate_transmission(self, key: str, eavesdrop: bool = False) -> Tuple[float, str, bool]:
        """
        Simulate encrypted transmission and detect eavesdropping
        
        Returns:
            Tuple of (error_rate, signature, eve_detected)
        """
        # Generate base signature
        original_signature = self.generate_hash_signature(key)
        
        if eavesdrop:
            # Simulate Eve intercepting and analyzing the transmission
            # Eve's interception causes detectable patterns
            
            # 45% of the time, Eve's presence is detected due to:
            # 1. Pattern analysis artifacts
            # 2. Timing anomalies
            # 3. Hash comparison mismatches
            eve_detected_prob = os.urandom(1)[0] / 255.0
            eve_detected = eve_detected_prob < self.eve_probability
            
            if eve_detected:
                # When Eve is detected, simulate error rate (15-50%)
                error_rate = (os.urandom(1)[0] / 255.0) * 0.35 + 0.15
                
                # Create corrupted signature (simulating tampering)
                corrupted_signature = hashlib.sha256(
                    (key + "_intercepted").encode()
                ).hexdigest()[:16]
                
                return error_rate, corrupted_signature, True
            else:
                # Eve not detected this time, but minor anomalies present (2-8%)
                error_rate = (os.urandom(1)[0] / 255.0) * 0.06 + 0.02
                return error_rate, original_signature, False
        else:
            # No eavesdropping - very low error rate (< 1%)
            error_rate = (os.urandom(1)[0] / 255.0) * 0.01
            return error_rate, original_signature, False
    
    def verify_transmission(self, key: str, received_signature: str, 
                           original_signature: str) -> bool:
        """Verify transmission integrity"""
        return received_signature == original_signature
    
    def detect_eve(self, key: str, eavesdrop: bool = False) -> Tuple[float, bool]:
        """
        Main detection method
        Returns: (error_rate, eve_detected)
        """
        error_rate, signature, eve_detected = self.simulate_transmission(key, eavesdrop)
        return error_rate, eve_detected


def detect_aes_eavesdropping(key: str, eavesdrop: bool = False) -> Tuple[float, bool]:
    """
    Detect eavesdropping on classical AES encryption
    
    Args:
        key: The encryption key being used
        eavesdrop: Whether to simulate eavesdropping
    
    Returns:
        Tuple of (error_rate, eve_detected)
    """
    detector = ClassicalEavesdropDetector()
    return detector.detect_eve(key, eavesdrop)
