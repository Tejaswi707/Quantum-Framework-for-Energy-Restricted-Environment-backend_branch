# Getting Started Guide

## 🎯 Quick Setup (5 minutes)

### For Windows Users (PowerShell)

#### Backend Setup:
```powershell
# Navigate to API folder
cd api

# Create virtual environment
python -m venv venv

# Activate virtual environment
.\venv\Scripts\Activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python -m uvicorn main:app --reload --port 8000
```

#### Frontend Setup (New Terminal/PowerShell):
```powershell
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

#### Open Browser:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

### For macOS/Linux Users

#### Backend Setup:
```bash
# Navigate to API folder
cd api

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python -m uvicorn main:app --reload --port 8000
```

#### Frontend Setup (New Terminal):
```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

---

## 📝 Usage Workflow

### Step 1: Prepare Your Data
- Have a CSV file ready with health data
- Columns should have numeric values for encryption
- Example: `Heart_Rate_Accuracy_Percent`, `Step_Count_Accuracy_Percent`

### Step 2: Upload Dataset
1. Open http://localhost:3000
2. Click "📤 Upload Data"
3. Upload your CSV file
4. Verify data preview displays correctly

### Step 3: Select Encryption Method
1. Go to "🔐 Encryption" tab
2. Choose:
   - **🔒 Classical AES** - Fast, standard encryption
   - **⚛️ QKD-AES** - Quantum-safe, detects eavesdropping

### Step 4: Configure Encryption
1. Select which columns to encrypt
2. (For QKD) Optionally enable Eve simulation to test eavesdropping detection
3. Click "🔐 Encrypt Data"

### Step 5: View Results
- Check metrics on "📊 Metrics" tab
- View encrypted data on "📋 Results" tab
- Monitor security on "🛡️ Security" tab

---

## 🧮 Example: Complete Workflow

### Sample CSV Data (health_data.csv)
```csv
Heart_Rate_Accuracy_Percent,Step_Count_Accuracy_Percent,Date
95.5,98.2,2024-01-01
92.3,97.5,2024-01-02
98.1,96.8,2024-01-03
```

### Workflow Steps:

**1. Upload:** Click "📤 Upload Data" → Select health_data.csv

**2. Encrypt (Classical AES):**
- Encryption Type: 🔒 Classical AES
- Select: `Heart_Rate_Accuracy_Percent`, `Step_Count_Accuracy_Percent`
- Click "🔐 Encrypt Data"
- Result: ~5-20ms encryption, ~1-2% CPU usage

**3. Encrypt (QKD-AES):**
- Encryption Type: ⚛️ QKD-AES
- Select same columns
- Optionally enable Eve simulation
- Click "🔐 Encrypt Data"
- Result: ~50-150ms encryption (includes key generation)

**4. Compare Metrics:**
- View bar charts showing time difference
- See CPU usage comparison
- Check distribution pie charts

**5. Download Results:**
- Go to "📋 Results"
- Click "💾 Export as CSV"
- File saved as `encrypted_data.csv`

---

## ⚙️ Troubleshooting

### Backend Won't Start
```
Error: Address already in use
Solution: Change port in command
python -m uvicorn main:app --port 8001
```

### Frontend Won't Connect to Backend
```
Error: Cannot connect to API
Solution: 
1. Make sure backend is running on port 8000
2. Check browser console for CORS errors
3. Verify API_BASE_URL in frontend/src/services/api.ts
```

### Dependencies Installation Fails
```bash
# Clear cache and reinstall
npm cache clean --force
pip cache purge
rm -rf node_modules
npm install
pip install -r requirements.txt
```

### Port 3000 Already in Use (Frontend)
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or start on different port
npm start -- --port 3001
```

---

## 🔑 Key Features Explained

### 🔒 Classical AES
- **Speed:** Very fast (ideal for real-time)
- **Security:** Good for current threats
- **Weakness:** Vulnerable to quantum computers
- **Use Case:** General data encryption

### ⚛️ Quantum Key Distribution (QKD)
- **Speed:** Slower (includes key generation)
- **Security:** Quantum-resistant
- **Advantage:** Detects eavesdropping
- **Use Case:** Long-term security, sensitive data

### 🕵️ Eve Simulation
Tests if system can detect eavesdropping:
- ✅ **Detected:** System rejected the key (SECURE)
- ❌ **Not Detected:** Eve successfully intercepted (data visible to attacker)

---

## 📊 Understanding Metrics

### Encryption Time
- **Classical AES:** Should be < 50ms
- **QKD-AES:** Should be 50-200ms
- Higher = More data or slow system

### CPU Usage
- **Normal range:** 1-5%
- **Peak range:** 5-10%
- Depends on data size and system

### QKD Error Rate
- **Ideal:** < 0.5%
- **Good:** 0.5-1%
- **Warning:** > 1% (possible eavesdropping)

---

## 🛡️ Security Tips

1. **For Development:**
   - Use provided health_data.csv
   - Test with small datasets first
   - Monitor console for errors

2. **For Production:**
   - Use HTTPS, not HTTP
   - Secure the API endpoint
   - Use proper CORS settings
   - Implement authentication

3. **Key Management:**
   - Don't share encryption keys
   - Rotate keys periodically
   - Store keys securely

---

## 📱 Testing Different Scenarios

### Scenario 1: Fast Encryption
- Use Classical AES
- Small dataset (< 100 rows)
- Single column
- Result: 5-10ms

### Scenario 2: Quantum-Safe
- Use QKD-AES
- Medium dataset (100-1000 rows)
- Multiple columns
- Result: 100-200ms with security

### Scenario 3: Eavesdropping Detection
- Use QKD-AES
- Enable Eve simulation
- Medium dataset
- Result: System detects and rejects key

### Scenario 4: Performance Analysis
- Run both AES and QKD-AES
- Same dataset
- Compare metrics on dashboard
- Export results

---

## 🎓 Learning More

- **Quantum Cryptography:** https://quantum.ibm.com/
- **BB84 Protocol:** Check quantum_AES/bb84_simulation.py
- **AES Encryption:** Check classical_AES/ folder
- **Performance Tips:** See utils/metrics.py

---

## 💡 Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Cannot upload CSV | Wrong format or large file | Use proper CSV, split large files |
| Encryption fails | Invalid columns selected | Select numeric columns only |
| Metrics not showing | No encryption performed | Complete encryption first |
| Eve detected (QKD) | Eavesdropping simulated | Expected! Shows system works |
| Slow encryption | Large dataset or slow PC | Use smaller dataset, check CPU |

---

## 📞 Need Help?

1. **Check logs:** Look at browser console and terminal
2. **Verify setup:** Make sure both frontend and backend are running
3. **Test API:** Visit http://localhost:8000/docs for API playground
4. **Read README:** See comprehensive README.md

---

**Happy encrypting! 🚀**
