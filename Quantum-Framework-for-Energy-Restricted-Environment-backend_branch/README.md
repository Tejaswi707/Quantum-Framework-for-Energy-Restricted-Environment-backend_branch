# 🔐 Quantum Encryption Framework - Full Stack Application

A complete web application for demonstrating Classical AES and Quantum Key Distribution (QKD) based AES encryption for energy-restricted environments.

## 📋 Project Overview

This project combines:
- **FastAPI Backend**: REST API wrapping quantum and classical encryption logic
- **React + TypeScript Frontend**: Modern UI with real-time visualization
- **Quantum Key Distribution**: BB84 protocol simulation for secure key exchange
- **Performance Metrics**: CPU usage, encryption time, and security analysis

## 🏗️ Architecture

```
┌─────────────────────────────────────┐
│   React + TypeScript Frontend       │
│  ├── Data Upload Component          │
│  ├── Encryption Dashboard           │
│  ├── Metrics Visualization          │
│  ├── Results Viewer                 │
│  └── Security Status                │
└────────────────┬────────────────────┘
                 │ HTTP/REST
┌────────────────▼────────────────────┐
│   FastAPI Backend (port 8000)       │
│  ├── /upload - CSV file upload      │
│  ├── /encrypt - AES/QKD encryption  │
│  ├── /decrypt - AES/QKD decryption  │
│  ├── /results - Data retrieval      │
│  └── /security - Status checks      │
└────────────────┬────────────────────┘
                 │
┌────────────────▼────────────────────┐
│   Backend Logic (Python)            │
│  ├── classical_AES/                 │
│  ├── quantum_AES/                   │
│  ├── utils/                         │
│  └── data/                          │
└─────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+ & npm
- Git

### Backend Setup (FastAPI)

1. **Navigate to API directory:**
```bash
cd api
```

2. **Create virtual environment:**
```bash
python -m venv venv
source venv/Scripts/activate  # On Windows
# or
source venv/bin/activate  # On macOS/Linux
```

3. **Install dependencies:**
```bash
pip install -r requirements.txt
```

4. **Run FastAPI server:**
```bash
python -m uvicorn main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`

**API Documentation:**
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend Setup (React)

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm start
```

The frontend will open at `http://localhost:3000`

## 📡 API Endpoints

### Health & Status
- `GET /health` - Backend health check

### Data Management
- `POST /upload` - Upload CSV dataset
- `GET /dataset/preview` - Get dataset preview
- `GET /dataset/columns` - Get available columns

### Encryption Operations
- `POST /encrypt` - Encrypt data (AES or QKD-AES)
  ```json
  {
    "columns": ["Heart_Rate_Accuracy_Percent"],
    "encryption_type": "AES",
    "eve_present": false
  }
  ```

- `POST /decrypt` - Decrypt data
  ```json
  {
    "columns": ["Heart_Rate_Accuracy_Percent"],
    "encryption_type": "AES",
    "key": "hex_encoded_key"
  }
  ```

### Results & Analytics
- `GET /results/encrypted` - Get encrypted dataset
- `GET /results/metrics` - Get encryption metrics
- `POST /results/export` - Export encrypted data as CSV
- `GET /performance-logs` - Get historical performance data
- `GET /security/status` - Get current security status

## 🎯 Features

### 1. **Data Upload Component**
- Drag-and-drop CSV file upload
- Data preview with table visualization
- Column type detection
- Data validation

### 2. **Encryption Dashboard**
- **Encryption Methods:**
  - 🔒 Classical AES (256-bit)
  - ⚛️ QKD-AES (Quantum Key Distribution)
  
- **Eve Simulation:**
  - Simulate eavesdropper attacks
  - Automatic detection of interference
  - Key rejection on detection

- **Column Selection:**
  - Multi-select encryption targets
  - Real-time column count display

### 3. **Performance Metrics**
- **Visualizations:**
  - ⏱️ Encryption time comparison (bar chart)
  - 💾 CPU usage monitoring (line chart)
  - 🔒 Encryption method distribution (pie chart)
  - 🕵️ Eavesdropping detection rates (pie chart)

- **Performance Log Table:**
  - Historical data analysis
  - Comparison metrics
  - Export capabilities

### 4. **Results Viewer**
- Encrypted dataset display
- Row pagination
- Cell encryption visualization
- CSV export functionality
- Copy-to-clipboard support

### 5. **Security Status**
- Real-time security indicators
- QKD error rate monitoring
- Eavesdropping detection alerts
- Key strength validation
- Security recommendations

## 🔐 Encryption Methods

### Classical AES
- **Algorithm:** AES-256
- **Mode:** CBC (Cipher Block Chaining)
- **Key Length:** 256 bits (32 bytes)
- **Advantages:** Fast, deterministic
- **Disadvantages:** Vulnerable to quantum computing

### Quantum Key Distribution (QKD) + AES
- **Key Distribution:** BB84 Protocol
- **QKD Error Rate:** ~0-1%
- **Eavesdropping Detection:** Quantum bit error rate analysis
- **Advantages:** Quantum-safe, detects eavesdropping
- **Note:** In energy-restricted environments, QKD provides better long-term security

## 📊 Performance Considerations

### CPU Usage
- Classical AES: 2-5% (highly optimized)
- QKD-AES: 3-8% (includes key generation)

### Encryption Time
- Classical AES: 10-50ms (depends on data size)
- QKD-AES: 50-200ms (includes QKD protocol)

### Energy Consumption
- Optimized for low-power devices
- Minimal memory footprint
- Efficient key management

## 🛠️ Project Structure

```
Quantum-Framework-for-Energy-Restricted-Environment-backend_branch/
├── api/
│   ├── main.py                 # FastAPI application
│   └── requirements.txt         # Python dependencies
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.tsx             # Main React component
│   │   ├── index.tsx           # Entry point
│   │   ├── components/
│   │   │   ├── DataUpload.tsx
│   │   │   ├── EncryptionDashboard.tsx
│   │   │   ├── MetricsVisualization.tsx
│   │   │   ├── ResultsViewer.tsx
│   │   │   └── SecurityStatus.tsx
│   │   ├── services/
│   │   │   └── api.ts          # API client
│   │   ├── styles/
│   │   │   ├── App.css
│   │   │   ├── index.css
│   │   │   ├── DataUpload.css
│   │   │   ├── EncryptionDashboard.css
│   │   │   ├── MetricsVisualization.css
│   │   │   ├── ResultsViewer.css
│   │   │   └── SecurityStatus.css
│   └── package.json
│
├── classical_AES/             # Classical encryption
│   ├── aes_encrypt_column.py
│   ├── aes_decrypt_column.py
│   └── demo_aes_plain.py
│
├── quantum_AES/               # Quantum encryption
│   ├── bb84_simulation.py
│   ├── qkd_key_manager.py
│   ├── aes_qkd_encrypt_column.py
│   ├── aes_qkd_decrypt_column.py
│   └── demo_aes_qkd.py
│
├── utils/
│   ├── dataset_utils.py
│   ├── metrics.py
│   └── plot_utils.py
│
├── data/
│   └── dataset.csv
│
└── results/
    ├── encrypted_dataset_AES.csv
    ├── encrypted_dataset_QKD.csv
    ├── performance_log.csv
    └── ...
```

## 🧪 Testing the Application

### Step 1: Upload Data
1. Click "📤 Upload Data" tab
2. Select a CSV file (use provided health_data.csv)
3. Verify preview displays correctly

### Step 2: Encrypt Data
1. Navigate to "🔐 Encryption" tab
2. Choose encryption method (AES or QKD-AES)
3. Select columns to encrypt
4. (Optional) Enable Eve simulation for QKD
5. Click "Encrypt Data"

### Step 3: View Metrics
1. Go to "📊 Metrics" tab
2. View performance comparisons
3. Check historical data table

### Step 4: Review Results
1. Click "📋 Results" tab
2. Inspect encrypted data
3. Download CSV file

### Step 5: Check Security
1. Visit "🛡️ Security" tab
2. Monitor security indicators
3. Review recommendations

## 🔧 Configuration

### Backend Configuration
Edit `api/main.py`:
- Change `host` and `port` in main block
- Adjust CORS origins for production
- Modify timeout settings

### Frontend Configuration
Edit `frontend/src/services/api.ts`:
- Change `API_BASE_URL` to match your backend
- Configure retry policies
- Add custom headers if needed

## 📈 Monitoring

### Performance Logs
- Automatically saved to `results/performance_log.csv`
- Columns:
  - `id` - Unique operation ID
  - `method` - Encryption method used
  - `columns` - Encrypted columns
  - `total_time` - Total encryption+decryption time
  - `cpu_usage` - Average CPU percentage
  - `qkd_used` - Whether QKD was used
  - `eve_detected` - Eavesdropping detection result

### Metrics Export
- Export encrypted data via UI
- Download performance logs
- Analyze trends over time

## 🚨 Security Best Practices

1. **Key Management:**
   - Never hardcode encryption keys
   - Use secure key storage
   - Rotate keys regularly

2. **Data Protection:**
   - Enable HTTPS in production
   - Use CORS properly
   - Validate all inputs

3. **QKD Security:**
   - Monitor error rates
   - Detect eavesdropping attempts
   - Discard compromised keys

4. **Environment:**
   - Run backend on secure server
   - Use firewall rules
   - Enable logging and monitoring

## 🐛 Troubleshooting

### Backend Issues

**Port Already in Use:**
```bash
# Change port in main.py
python -m uvicorn main:app --port 8001
```

**Import Errors:**
```bash
# Ensure you're in correct directory and venv is active
pip install -r requirements.txt
```

**CORS Issues:**
Update CORS settings in `api/main.py`:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Your frontend URL
)
```

### Frontend Issues

**Dependency Issues:**
```bash
npm cache clean --force
rm -rf node_modules
npm install
```

**API Connection Error:**
- Check if backend is running on port 8000
- Verify `API_BASE_URL` in `src/services/api.ts`
- Check browser console for CORS errors

## 📚 Documentation

- **FastAPI Docs:** http://localhost:8000/docs
- **React Documentation:** https://react.dev
- **TypeScript:** https://www.typescriptlang.org/docs/
- **Recharts:** https://recharts.org/

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Authors

- Quantum Encryption Research Team
- Energy-Restricted Environment Optimization

## 🙏 Acknowledgments

- BB84 Quantum Key Distribution Protocol
- PyCryptodome library
- React & TypeScript communities
- FastAPI framework team

## 📞 Support

For issues and questions:
1. Check existing GitHub issues
2. Create new issue with detailed description
3. Include logs and error messages
4. Provide reproduction steps

## 🎓 Learning Resources

- [Quantum Computing Basics](https://quantum.ibm.com/)
- [Cryptography Fundamentals](https://www.khanacademy.org/)
- [BB84 Protocol Explained](https://en.wikipedia.org/wiki/BB84)
- [AES Encryption](https://csrc.nist.gov/publications/detail/fips/197/final)

---

**Built with ❤️ for secure data encryption in energy-restricted environments**
