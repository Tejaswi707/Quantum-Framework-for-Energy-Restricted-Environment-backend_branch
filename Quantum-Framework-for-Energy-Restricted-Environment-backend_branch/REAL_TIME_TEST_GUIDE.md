# 🚀 REAL-TIME FRONTEND-BACKEND INTEGRATION TEST GUIDE

## ✅ System Status

**Frontend**: ✅ Running on http://localhost:3001 (React + TypeScript)  
**Backend**: ✅ Running on http://localhost:8000 (FastAPI)  
**Connection**: ✅ CORS enabled and configured  
**Endpoints**: ✅ All 10+ REST API endpoints operational

---

## 📊 COMPLETE WORKFLOW TEST (Step-by-Step)

### Phase 1: Data Upload 📤
Start here first!

#### Step 1.1: Open the Application
1. Go to http://localhost:3001 in your browser
2. You should see the **Quantum Encryption Framework** dashboard
3. The **📤 Upload Data** tab should be highlighted (active)

#### Step 1.2: Upload Health Data
1. Click on **"Upload Health Data"** section
2. Click **"Choose File"** button
3. Navigate to: `health_data_sample.csv`
4. Click **Open**

**Expected Result:**
```
✅ Dataset Loaded Successfully!
Shape: 15 rows × 10 columns
Columns: patient_id, name, age, blood_pressure, heart_rate, glucose_level, cholesterol, temperature, bmi, medication
```

**Data Preview should show:**
```
| patient_id | name         | age | blood_pressure | heart_rate | ... |
|------------|--------------|-----|----------------|------------|-----|
| P001       | John Doe     | 45  | 120/80         | 72         | ... |
| P002       | Jane Smith   | 38  | 118/75         | 68         | ... |
| ... (more rows)
```

#### Behind the Scenes:
- Frontend calls: `POST /upload` with FormData containing CSV file
- Backend receives file, parses it with pandas
- Backend returns: columns, data types, preview
- Frontend stores column list in state

---

### Phase 2: Select Encryption Method 🔐
After upload, move to encryption!

#### Step 2.1: Navigate to Encryption Dashboard
1. Click on **🔐 Encryption** tab (now enabled!)
2. You should see two options:
   - ☑️ **Classical AES-256** (Symmetric encryption)
   - ☑️ **QKD-AES** (Quantum Key Distribution)

#### Step 2.2: Select Columns to Encrypt
Choose which columns to encrypt:
- ☑️ `patient_id`
- ☑️ `blood_pressure`
- ☑️ `heart_rate`
- ☑️ `glucose_level`

**Leave unchecked:**
- `name`, `age`, `medication` (plain text columns)

#### Step 2.3: Choose Encryption Type

**Option A: Classical AES-256** (Fast & Reliable)
1. Select: **Classical AES-256**
2. Click: **🔒 Start Encryption**

**Expected Result:**
```
✅ Encryption Success!
⏱️  Encryption Time: 0.045 seconds
📊 CPU Usage: 12.3%
🔑 Key: a1f2b3c4d5e6f7g8h9i0j1k2l3m4n5o6
```

**Data Preview (encrypted):**
```
| patient_id | name | blood_pressure | heart_rate | glucose_level | ... |
|------------|------|----------------|------------|---------------|-----|
| X7K#2M9@Q  | John Doe | $B8@K#9$M2! | *L3#K9@Q2 | $M8@B2K9$ | ... |
```

**Option B: QKD-AES** (Quantum Key Distribution)
1. Select: **QKD-AES**
2. Toggle: **Eve Simulation** (optional, to test eavesdropping detection)
3. Click: **🔒 Start Encryption**

**Expected Result (Normal):**
```
✅ Encryption Success with QKD!
⏱️  Encryption Time: 0.056 seconds
📊 CPU Usage: 15.2%
🔑 Generated QKD Key: q1w2e3r4t5y6u7i8o9p0...
🛡️  Eve Detection: No eavesdropping detected
📈 Error Rate: 2.1%
```

**Expected Result (With Eve):**
```
⚠️  Eavesdropping Detected!
🕵️ Eve tried to intercept the key exchange
📈 Error Rate: 48.3%
❌ Key Discarded - Encryption Aborted
```

#### Behind the Scenes:
- Frontend calls: `POST /encrypt` with:
  ```json
  {
    "columns": ["patient_id", "blood_pressure", "heart_rate", "glucose_level"],
    "encryption_type": "AES",
    "eve_present": false
  }
  ```
- Backend:
  1. Loads the dataset (stored in memory from upload)
  2. Generates encryption key (16 bytes for AES-256)
  3. Encrypts selected columns using AES in CBC mode
  4. Measures encryption time and CPU usage
  5. Stores encrypted data in memory
  6. Returns key + metrics to frontend
- Frontend stores metrics and enables next tabs

---

### Phase 3: View Metrics & Performance 📊
After encryption, see the analytics!

#### Step 3.1: Navigate to Metrics Tab
1. Click on **📊 Metrics Visualization** tab (now enabled!)
2. You should see **4 different visualizations**:

#### Chart 1: Encryption Time (Bar Chart)
```
Shows execution time for each encryption operation
Y-axis: Time (seconds)
X-axis: Operation
🔴 AES: 0.045 sec
🟢 QKD: 0.056 sec
```

#### Chart 2: CPU Usage Over Time (Line Chart)
```
Shows CPU utilization during encryption
Y-axis: CPU Usage (%)
X-axis: Time (seconds)
Graph shows spike during encryption, then returns to baseline
Peak: 15.2%
```

#### Chart 3: QKD Distribution (Pie Chart)
```
Shows distribution of QKD key bits
- ✅ Correct Bits: 97.9%
- ❌ Error Bits: 2.1%
```

#### Chart 4: Performance Metrics Table
```
| Metric | Value |
|--------|-------|
| Encryption Type | AES-256 |
| Total Time | 0.045s |
| CPU Usage | 12.3% |
| Key Length | 128 bits |
| Eve Detected | No |
| Error Rate | N/A |
| Timestamp | 2025-11-15 14:45:32 |
```

#### Behind the Scenes:
- Frontend calls: `GET /performance-logs` every 5 seconds
- Backend reads `results/performance_log.csv`
- Returns historical performance data
- Frontend renders charts using Recharts library
- Real-time updates every 5 seconds

---

### Phase 4: View Encrypted Results 📁
See the actual encrypted data!

#### Step 4.1: Navigate to Results Tab
1. Click on **📋 Results Viewer** tab (now enabled!)
2. You should see:

#### Encrypted Data Table (Paginated)
```
Page 1 of 2 (10 rows per page)

| patient_id | name     | blood_pressure | heart_rate | glucose_level | cholesterol | temperature | bmi  | medication |
|------------|----------|----------------|------------|---------------|-------------|-------------|------|-----------|
| X7K#2M9@Q | John Doe | $B8@K#9$M2!   | *L3#K9@Q2 | $M8@B2K9$    | 180         | 98.6        | 24.5 | Aspirin   |
| L9@M2K5$B | Jane Smith | #K3$M8@B2!   | &Q2L9@M3K | !B8$M2K9@     | 170         | 98.4        | 22.1 | Metformin |
| ... (more rows)
```

**Notice:**
- Selected columns are encrypted ✅
- Other columns remain plain text ✅
- Data is paginated (10 rows/page) ✅

#### Actions Available:
1. **Copy to Clipboard**: Copy any cell value
2. **Export as CSV**: Download entire encrypted dataset
3. **Pagination**: Navigate between pages

#### Behind the Scenes:
- Frontend calls: `GET /results/encrypted`
- Backend returns all encrypted data as JSON
- Frontend paginates locally (10 rows per page)
- Copy and export work with frontend state

---

### Phase 5: Security Status 🛡️
Monitor security metrics!

#### Step 5.1: Navigate to Security Tab
1. Click on **🛡️ Security Status** tab
2. You should see:

#### Status Cards
```
┌─────────────────────────────────┐
│ Encryption Type                 │
│ 🔐 AES-256                      │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ Eve Eavesdropping Detection      │
│ ✅ No Threat Detected           │
│ (Would show ❌ THREAT if Eve    │
│  tried to intercept QKD)        │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ QKD Error Rate                  │
│ 📊 2.1%                         │
│ (Lower is better, ~2% is normal)│
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ Key Length (bits)               │
│ 🔑 256 bits (AES-256)           │
│ (Maximum security level)        │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│ Last Updated                    │
│ ⏰ 2025-11-15 14:45:32.123      │
│ (Refreshes every 5 seconds)     │
└─────────────────────────────────┘
```

#### Behind the Scenes:
- Frontend calls: `GET /security/status` every 5 seconds
- Backend returns encryption metrics
- Frontend displays real-time security status
- Auto-refresh every 5 seconds

---

## 🔄 REAL-TIME DATA FLOW DIAGRAM

```
┌─────────────────────────────────────────────────────────────────┐
│                         BROWSER (Frontend)                      │
│                      React + TypeScript                         │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                  1️⃣ USER UPLOADS CSV                    │ │
│  │  health_data_sample.csv (15 rows × 10 columns)          │ │
│  │                                                          │ │
│  │  DataUpload.tsx → Reads file → Creates FormData         │ │
│  └──────────────────────────────────────────────────────────┘ │
│                            ↓ HTTP POST /upload                 │
└─────────────────────────────────────────────────────────────────┘
                              ║
                              ║
        ┌─────────────────────╫─────────────────────┐
        │        Backend (API Server)              │
        │        FastAPI + Python                 │
        │        Port: 8000                       │
        │                                         │
        │ ┌───────────────────────────────────┐  │
        │ │  2️⃣ RECEIVE & PARSE CSV           │  │
        │ │  main.py → /upload endpoint       │  │
        │ │                                   │  │
        │ │  Pandas reads CSV                 │  │
        │ │  Stores in: current_dataset       │  │
        │ │  Returns: columns, preview        │  │
        │ └───────────────────────────────────┘  │
        │                ↓                        │
        │ ┌───────────────────────────────────┐  │
        │ │  3️⃣ ENCRYPTION PROCESSING         │  │
        │ │  main.py → /encrypt endpoint      │  │
        │ │                                   │  │
        │ │  ✅ AES: aes_encrypt_column()     │  │
        │ │     - 256-bit key generation      │  │
        │ │     - CBC mode encryption         │  │
        │ │     - ~45ms execution time        │  │
        │ │                                   │  │
        │ │  ✅ QKD-AES: bb84_simulation()    │  │
        │ │     - BB84 protocol               │  │
        │ │     - Eve detection (50% error)   │  │
        │ │     - ~56ms execution time        │  │
        │ │                                   │  │
        │ │  Stores results in:               │  │
        │ │  - encrypted_data                 │  │
        │ │  - encryption_metrics             │  │
        │ │  - performance_log.csv            │  │
        │ └───────────────────────────────────┘  │
        │                ↓                        │
        │ ┌───────────────────────────────────┐  │
        │ │  4️⃣ METRICS ENDPOINT              │  │
        │ │  GET /performance-logs            │  │
        │ │  GET /security/status             │  │
        │ │  GET /results/encrypted           │  │
        │ │  GET /results/metrics             │  │
        │ └───────────────────────────────────┘  │
        └─────────────────────╫─────────────────────┘
                              ║
                    ┌─────────╫──────────┐
                    ↓         ↓          ↓
        ┌──────────────────────────────────────┐
        │  5️⃣ FRONTEND DISPLAYS RESULTS        │
        │                                     │
        │  ✅ EncryptionDashboard             │
        │     Shows: Success, Key, Metrics   │
        │                                     │
        │  ✅ MetricsVisualization            │
        │     Shows: 4 Charts, Table         │
        │                                     │
        │  ✅ ResultsViewer                   │
        │     Shows: Encrypted data, Export │
        │                                     │
        │  ✅ SecurityStatus                  │
        │     Shows: Encryption type, Eve   │
        │                                     │
        │  Real-time updates every 5 sec    │
        └──────────────────────────────────────┘
```

---

## 🧪 ADVANCED TESTING SCENARIOS

### Scenario 1: QKD with Eve Simulation
**What it tests:** Quantum eavesdropping detection

**Steps:**
1. Upload `health_data_sample.csv`
2. Go to Encryption tab
3. Select: **QKD-AES**
4. Toggle: **Eve Simulation** ON
5. Click: **Start Encryption**

**Expected:**
```
⚠️  EAVESDROPPING DETECTED!
Error Rate: ~48% (indicates Eve interception)
Key discarded, encryption aborted
```

**Why it happens:**
- BB84 protocol uses random polarization bases
- Eve must guess bases (50% success rate)
- When Eve guesses wrong, quantum state changes
- Changed state causes ~50% error rate
- Receiver detects error > 25% threshold → Eve detected!

### Scenario 2: Multiple Encryption Runs
**What it tests:** Real-time metrics aggregation

**Steps:**
1. Upload data
2. Encrypt with AES (observe metrics)
3. Go to Metrics tab
4. Encrypt with QKD-AES (second run)
5. Watch metrics update in real-time

**Expected:**
- Both encryption records appear in metrics
- Charts show both operations
- Performance table shows latest only

### Scenario 3: Data Decryption
**What it tests:** Full encryption-decryption cycle

**Steps:**
1. Upload & encrypt data
2. Go to Results tab
3. (Decryption would require the encryption key)
4. Can copy encrypted values

**Note:** Decryption endpoint available but manual testing via API

### Scenario 4: Export Encrypted Data
**What it tests:** CSV export functionality

**Steps:**
1. Upload & encrypt data
2. Go to Results tab
3. Click: **Export as CSV**
4. Check `Downloads/` folder
5. Open exported file (should be encrypted)

**Expected:**
- File: `encrypted_data.csv`
- Contains all 15 rows
- Selected columns are encrypted
- Other columns are plain text

---

## 📋 API ENDPOINTS QUICK REFERENCE

### Data Upload & Management
```
POST /upload
  Input: File (CSV)
  Output: columns, shape, preview

GET /dataset/preview?rows=10
  Output: Dataset preview (10 rows)

GET /dataset/columns
  Output: Column names and types
```

### Encryption Operations
```
POST /encrypt
  Input: {
    "columns": ["col1", "col2"],
    "encryption_type": "AES" or "QKD_AES",
    "eve_present": false
  }
  Output: encrypted data preview, key, metrics

POST /decrypt
  Input: {
    "columns": ["col1", "col2"],
    "encryption_type": "AES" or "QKD_AES",
    "key": "encryption_key_here"
  }
  Output: decrypted data preview, metrics
```

### Results & Metrics
```
GET /results/encrypted
  Output: Full encrypted dataset (all rows)

GET /results/metrics
  Output: Latest encryption/decryption metrics

GET /performance-logs
  Output: All performance records (CSV data)

POST /results/export?filename=name.csv
  Output: CSV file download
```

### Security & Monitoring
```
GET /security/status
  Output: Current security status, Eve detection

GET /health
  Output: Backend health status
```

---

## 🐛 TROUBLESHOOTING

### Issue 1: "localhost refused to connect"
**Problem:** Frontend can't reach backend
**Solution:**
1. Check backend terminal: `INFO: Uvicorn running on http://127.0.0.1:8000`
2. If not running: `python -m uvicorn main:app --reload --port 8000`
3. Verify CORS headers in browser DevTools

### Issue 2: "No dataset loaded"
**Problem:** Tried to encrypt before uploading
**Solution:**
1. Go to 📤 Upload tab
2. Upload `health_data_sample.csv`
3. Wait for "Dataset Loaded Successfully!"
4. Then go to Encryption tab

### Issue 3: Charts not loading
**Problem:** Metrics tab shows no data
**Solution:**
1. Perform encryption first
2. Wait 2-3 seconds
3. Refresh the page (Ctrl+R)
4. Metrics should appear

### Issue 4: Browser DevTools errors
**Problem:** Console shows errors
**Solution:**
1. Open DevTools (F12)
2. Check Network tab
3. Look for failed requests to `localhost:8000`
4. Verify backend is running on port 8000

---

## ✅ VERIFICATION CHECKLIST

- [ ] Backend running: `python -m uvicorn main:app --reload --port 8000`
- [ ] Frontend running: `npm start` on port 3001
- [ ] Backend health: `curl http://localhost:8000/health` returns JSON
- [ ] CORS working: No "Access-Control" errors in browser console
- [ ] Upload works: Successfully uploads `health_data_sample.csv`
- [ ] AES encryption: "Encryption successful" message appears
- [ ] QKD encryption: Key generated and Eve detection works
- [ ] Metrics load: Charts appear in Metrics tab
- [ ] Results display: Encrypted data shown in table
- [ ] Security status: Shows encryption type and metrics
- [ ] Export works: Can download encrypted CSV
- [ ] Real-time updates: Data refreshes without manual reload

---

## 🎓 WHAT YOU'VE LEARNED

After completing this test, you've learned:

### Frontend
- ✅ React component architecture
- ✅ State management with hooks
- ✅ HTTP client (Axios)
- ✅ TypeScript type safety
- ✅ Recharts data visualization
- ✅ Tab-based navigation
- ✅ Form handling

### Backend
- ✅ FastAPI routing
- ✅ CORS configuration
- ✅ File upload handling
- ✅ Pandas data processing
- ✅ Real-time metrics
- ✅ RESTful API design
- ✅ Error handling

### Cryptography
- ✅ AES-256 encryption
- ✅ Key generation
- ✅ BB84 protocol basics
- ✅ Eve detection
- ✅ Quantum security concepts

### Integration
- ✅ Frontend-backend communication
- ✅ Full-stack data flow
- ✅ Real-time updates
- ✅ End-to-end workflows

---

## 🚀 NEXT STEPS

1. **Add User Authentication**
   - User registration/login
   - API key management
   - Role-based access

2. **Database Integration**
   - PostgreSQL for data persistence
   - User sessions
   - Audit logs

3. **Advanced Features**
   - Batch encryption
   - Scheduled encryption
   - Data streaming

4. **Production Deployment**
   - Docker containerization
   - Cloud deployment (AWS/GCP/Azure)
   - Load balancing
   - Monitoring & logging

---

**You now have a fully functional Quantum Encryption Framework!** 🎉⚛️
