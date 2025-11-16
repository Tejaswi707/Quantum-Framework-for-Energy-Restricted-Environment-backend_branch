"""
FastAPI Backend for Quantum Encryption Framework
Provides REST endpoints for Classical AES and QKD-AES encryption operations
"""

from fastapi import FastAPI, UploadFile, File, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
import pandas as pd
import io
import os
import sys
from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel

# Add parent directory to path to import backend modules
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))

from classical_AES.aes_encrypt_column import aes_encrypt_column
from classical_AES.aes_decrypt_column import aes_decrypt_column
from classical_AES.aes_eavesdropping_detector import detect_aes_eavesdropping
from quantum_AES.qkd_key_manager import generate_qkd_key
from quantum_AES.aes_qkd_encrypt_column import aes_qkd_encrypt
from quantum_AES.aes_qkd_decrypt_column import aes_qkd_decrypt
from utils.metrics import measure, log_performance
from utils.dataset_utils import load_dataset, save_dataset

# Initialize FastAPI app
app = FastAPI(
    title="Quantum Encryption Framework API",
    description="API for Classical AES and Quantum Key Distribution (QKD) based AES encryption",
    version="1.0.0"
)

# Configure CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class EncryptionRequest(BaseModel):
    """Model for encryption request"""
    columns: List[str]
    encryption_type: str  # "AES" or "QKD_AES"
    eve_present: Optional[bool] = False

class DecryptionRequest(BaseModel):
    """Model for decryption request"""
    columns: List[str]
    encryption_type: str  # "AES" or "QKD_AES"
    key: str

class PerformanceMetrics(BaseModel):
    """Model for performance metrics response"""
    encryption_time: float
    decryption_time: float
    cpu_usage: float
    total_time: float
    eve_detected: Optional[bool] = None
    error_rate: Optional[float] = None

# Global variables to store current dataset and results
current_dataset = None
current_key = None
encrypted_data = None
encryption_metrics = None

# ==================== HEALTH CHECK ====================
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "service": "Quantum Encryption Framework API"
    }

# ==================== DATA MANAGEMENT ====================
@app.post("/upload")
async def upload_dataset(file: UploadFile = File(...)):
    """
    Upload CSV dataset
    Returns dataset info and columns
    """
    global current_dataset
    try:
        print(f"📥 Upload started: {file.filename}")
        contents = await file.read()
        print(f"✅ File read: {len(contents)} bytes")
        
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
        print(f"✅ CSV parsed: {df.shape}")
        
        current_dataset = df
        print(f"✅ Dataset stored in memory")
        
        # Convert preview to dict and replace NaN with null
        preview_data = df.head(5).to_dict(orient='records')
        for row in preview_data:
            for key, value in row.items():
                if pd.isna(value):
                    row[key] = None
        
        response = {
            "status": "success",
            "message": "Dataset uploaded successfully",
            "shape": list(df.shape),  # Convert tuple to list for JSON serialization
            "columns": df.columns.tolist(),
            "dtypes": df.dtypes.astype(str).to_dict(),
            "preview": preview_data
        }
        print(f"✅ Response prepared")
        return response
    except Exception as e:
        print(f"❌ Error during upload: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/dataset/preview")
async def get_dataset_preview(rows: int = 10):
    """Get preview of current dataset"""
    if current_dataset is None:
        raise HTTPException(status_code=400, detail="No dataset loaded")
    
    return {
        "shape": current_dataset.shape,
        "columns": current_dataset.columns.tolist(),
        "preview": current_dataset.head(rows).to_dict(orient='records')
    }

@app.get("/dataset/columns")
async def get_dataset_columns():
    """Get columns from current dataset"""
    if current_dataset is None:
        raise HTTPException(status_code=400, detail="No dataset loaded")
    
    return {
        "columns": current_dataset.columns.tolist(),
        "dtypes": current_dataset.dtypes.astype(str).to_dict()
    }

# ==================== ENCRYPTION ENDPOINTS ====================
@app.post("/encrypt")
async def encrypt_data(request: EncryptionRequest):
    """
    Encrypt selected columns of the dataset
    Supports both Classical AES and QKD-AES
    """
    global current_dataset, current_key, encrypted_data, encryption_metrics
    
    if current_dataset is None:
        raise HTTPException(status_code=400, detail="No dataset loaded")
    
    try:
        df_copy = current_dataset.copy()
        
        if request.encryption_type == "AES":
            # Classical AES Encryption with Eavesdropping Detection
            import os
            current_key = os.urandom(16).hex()
            
            # Detect potential eavesdropping
            error_rate, eve_detected = detect_aes_eavesdropping(
                current_key, 
                eavesdrop=request.eve_present
            )
            
            if eve_detected and request.eve_present:
                # Eavesdropping detected - abort encryption
                return {
                    "status": "eavesdropping_detected",
                    "message": "⚠️ Eavesdropping detected on classical channel! Key compromised.",
                    "encryption_type": "AES",
                    "eve_detected": True,
                    "error_rate": error_rate * 100
                }
            
            enc_df, enc_time, cpu_enc = measure(
                aes_encrypt_column,
                df_copy,
                request.columns,
                current_key
            )
            
            encrypted_data = enc_df
            encryption_metrics = {
                "encryption_time": enc_time,
                "cpu_usage": cpu_enc,
                "encryption_type": "AES",
                "eve_detected": eve_detected,
                "error_rate": error_rate * 100,
                "key": current_key
            }
            
            return {
                "status": "success",
                "message": "✅ Data encrypted successfully with AES",
                "encryption_type": "AES",
                "encryption_time": enc_time,
                "cpu_usage": cpu_enc,
                "key": current_key,
                "eve_detected": eve_detected,
                "error_rate": error_rate * 100,
                "encrypted_shape": enc_df.shape,
                "preview": enc_df.head(5).to_dict(orient='records')
            }
        
        elif request.encryption_type == "QKD_AES":
            # QKD-AES Encryption
            key, error_rate, detected = generate_qkd_key(eavesdrop=request.eve_present)
            current_key = key
            
            if detected:
                return {
                    "status": "eavesdropping_detected",
                    "message": "Eavesdropping detected! Key discarded.",
                    "encryption_type": "QKD_AES",
                    "eve_detected": True,
                    "error_rate": error_rate
                }
            
            enc_df, enc_time, cpu_enc = measure(
                aes_qkd_encrypt,
                df_copy,
                request.columns,
                key
            )
            
            encrypted_data = enc_df
            encryption_metrics = {
                "encryption_time": enc_time,
                "cpu_usage": cpu_enc,
                "encryption_type": "QKD_AES",
                "eve_detected": False,
                "error_rate": error_rate,
                "key": key
            }
            
            return {
                "status": "success",
                "message": "Data encrypted successfully with QKD-AES",
                "encryption_type": "QKD_AES",
                "encryption_time": enc_time,
                "cpu_usage": cpu_enc,
                "error_rate": error_rate,
                "eve_detected": detected,
                "key": key,
                "encrypted_shape": enc_df.shape,
                "preview": enc_df.head(5).to_dict(orient='records')
            }
        
        else:
            raise HTTPException(status_code=400, detail="Invalid encryption type")
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/decrypt")
async def decrypt_data(request: DecryptionRequest):
    """
    Decrypt selected columns of the encrypted dataset
    """
    if encrypted_data is None:
        raise HTTPException(status_code=400, detail="No encrypted data available")
    
    try:
        df_copy = encrypted_data.copy()
        
        if request.encryption_type == "AES":
            dec_df, dec_time, cpu_dec = measure(
                aes_decrypt_column,
                df_copy,
                request.columns,
                request.key
            )
        
        elif request.encryption_type == "QKD_AES":
            dec_df, dec_time, cpu_dec = measure(
                aes_qkd_decrypt,
                df_copy,
                request.columns,
                request.key
            )
        
        else:
            raise HTTPException(status_code=400, detail="Invalid encryption type")
        
        # Update metrics
        if encryption_metrics:
            encryption_metrics["decryption_time"] = dec_time
            encryption_metrics["decryption_cpu"] = cpu_dec
        
        return {
            "status": "success",
            "message": "Data decrypted successfully",
            "decryption_time": dec_time,
            "cpu_usage": cpu_dec,
            "total_time": (encryption_metrics.get("encryption_time", 0) or 0) + dec_time if encryption_metrics else dec_time,
            "decrypted_shape": dec_df.shape,
            "preview": dec_df.head(5).to_dict(orient='records')
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ==================== RESULTS & METRICS ====================
@app.get("/results/encrypted")
async def get_encrypted_results():
    """Get current encrypted dataset"""
    if encrypted_data is None:
        raise HTTPException(status_code=400, detail="No encrypted data available")
    
    return {
        "shape": encrypted_data.shape,
        "data": encrypted_data.to_dict(orient='records')
    }

@app.get("/results/metrics")
async def get_metrics():
    """Get latest encryption/decryption metrics"""
    if encryption_metrics is None:
        raise HTTPException(status_code=400, detail="No metrics available")
    
    return encryption_metrics

@app.post("/results/export")
async def export_encrypted_data(filename: Optional[str] = "encrypted_data.csv"):
    """Export encrypted data as CSV"""
    if encrypted_data is None:
        raise HTTPException(status_code=400, detail="No encrypted data available")
    
    try:
        encrypted_data.to_csv(filename, index=False)
        return FileResponse(filename, media_type="text/csv", filename=filename)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/performance-logs")
async def get_performance_logs():
    """Get performance logs from CSV"""
    log_file = "results/performance_log.csv"
    try:
        if os.path.exists(log_file):
            logs = pd.read_csv(log_file)
            return {
                "status": "success",
                "logs": logs.to_dict(orient='records')
            }
        else:
            return {
                "status": "no_logs",
                "message": "No performance logs found yet"
            }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ==================== SECURITY STATUS ====================
@app.get("/security/status")
async def get_security_status():
    """Get current security status"""
    if encryption_metrics is None:
        return {
            "status": "no_encryption",
            "message": "No encryption performed yet"
        }
    
    return {
        "encryption_type": encryption_metrics.get("encryption_type"),
        "eve_detected": encryption_metrics.get("eve_detected", False),
        "error_rate": encryption_metrics.get("error_rate"),
        "key_length": len(encryption_metrics.get("key", "")) if "key" in encryption_metrics else 0,
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
