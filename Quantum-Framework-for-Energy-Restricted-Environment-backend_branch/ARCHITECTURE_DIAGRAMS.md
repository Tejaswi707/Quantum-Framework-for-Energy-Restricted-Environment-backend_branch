# 📊 VISUAL ARCHITECTURE & FLOW DIAGRAMS

## System Architecture Diagram

```
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                     USER BROWSER (CLIENT)                     ┃
┃                                                               ┃
┃  ┌─────────────────────────────────────────────────────────┐ ┃
┃  │  React Application (http://localhost:3001)             │ ┃
┃  │                                                         │ ┃
┃  │  ┌─────────────────────────────────────────────────┐  │ ┃
┃  │  │ App.tsx (Main Component)                        │  │ ┃
┃  │  │ - Global state                                  │  │ ┃
┃  │  │ - Tab routing                                  │  │ ┃
┃  │  │ - API service initialization                   │  │ ┃
┃  │  └─────────────────────────────────────────────────┘  │ ┃
┃  │                         │                               │ ┃
┃  │          ┌──────────────┼──────────────┐               │ ┃
┃  │          │              │              │               │ ┃
┃  │          ▼              ▼              ▼               │ ┃
┃  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐  │ ┃
┃  │  │ DataUpload   │ │ Encryption   │ │ Metrics      │  │ ┃
┃  │  │ Component    │ │ Dashboard    │ │ Charts       │  │ ┃
┃  │  └──────────────┘ └──────────────┘ └──────────────┘  │ ┃
┃  │  ┌──────────────┐ ┌──────────────┐                    │ ┃
┃  │  │ Results      │ │ Security     │                    │ ┃
┃  │  │ Viewer       │ │ Status       │                    │ ┃
┃  │  └──────────────┘ └──────────────┘                    │ ┃
┃  │                                                         │ ┃
┃  │  ┌─────────────────────────────────────────────────┐  │ ┃
┃  │  │ api.ts (HTTP Client Service)                    │  │ ┃
┃  │  │ - Axios configuration                           │  │ ┃
┃  │  │ - API method definitions                        │  │ ┃
┃  │  │ - Request/Response handling                     │  │ ┃
┃  │  └─────────────────────────────────────────────────┘  │ ┃
┃  └─────────────────────────────────────────────────────────┘ ┃
┃                         │                                     ┃
┃                         │ HTTP REST API                       ┃
┃                         │ (JSON over HTTP)                    ┃
┃                         │                                     ┃
┗━━━━━━━━━━━━━━━━━━━━━━━┃━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                          │
                          │
        ┌─────────────────▼──────────────────┐
        │                                    │
┏━━━━━━┃━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓ │
┃      │     FASTAPI BACKEND SERVER        │ │
┃      │   (http://localhost:8000)        │ │
┃      │                                   │ │
┃  ┌───▼───────────────────────────────┐  │ │
┃  │ FastAPI Application               │  │ │
┃  │ main.py (340+ lines)              │  │ │
┃  │                                   │  │ │
┃  │  Routes:                          │  │ │
┃  │  ├─ POST /upload-dataset          │  │ │
┃  │  ├─ POST /encrypt                 │  │ │
┃  │  ├─ POST /decrypt                 │  │ │
┃  │  ├─ GET /performance-logs         │  │ │
┃  │  ├─ POST /bb84-simulation         │  │ │
┃  │  └─ GET /health                   │  │ │
┃  └───┬───────────────────────────────┘  │ │
┃      │                                   │ │
┃  ┌───▼───────────────────────────────┐  │ │
┃  │ Business Logic                    │  │ │
┃  │                                   │  │ │
┃  │ ├─ Pandas (CSV processing)        │  │ │
┃  │ ├─ PyCryptodome (AES-256)         │  │ │
┃  │ ├─ BB84 Protocol (Quantum)        │  │ │
┃  │ ├─ psutil (CPU monitoring)        │  │ │
┃  │ └─ UUID (unique IDs)              │  │ │
┃  └───┬───────────────────────────────┘  │ │
┃      │                                   │ │
┃      │ File I/O                         │ │
┃      │                                   │ │
┃  ┌───▼───────────────────────────────┐  │ │
┃  │ Data Storage (CSV Files)          │  │ │
┃  │                                   │  │ │
┃  │ ├─ health_data.csv (input)        │  │ │
┃  │ ├─ encrypted_dataset_AES.csv      │  │ │
┃  │ ├─ encrypted_dataset_QKD.csv      │  │ │
┃  │ ├─ decrypted_dataset_*.csv        │  │ │
┃  │ └─ performance_log.csv            │  │ │
┃  └───────────────────────────────────┘  │ │
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛ │
        │                                    │
        └────────────────────────────────────┘
```

---

## Request-Response Flow Diagram

### Upload Dataset Flow

```
USER ACTION
    │
    ▼
┌─────────────────────────────────┐
│ Click "Upload Dataset"          │
│ Select CSV file                 │
└──────────┬──────────────────────┘
           │
           ▼
    ┌─────────────────────────┐
    │ handleSubmit()          │
    │ (DataUpload.tsx)        │
    └──────────┬──────────────┘
               │
               ▼
    ┌──────────────────────────────────────────┐
    │ Create FormData                          │
    │ formData.append('file', file)            │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ┌──────────────────────────────────────────┐
    │ apiService.uploadDataset(file)           │
    │ (Axios POST request)                     │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ╔═══════════════════════════════════════════╗
    ║ HTTP NETWORK                              ║
    ║                                           ║
    ║ POST /upload-dataset HTTP/1.1             ║
    ║ Host: localhost:8000                      ║
    ║ Content-Type: multipart/form-data         ║
    ║                                           ║
    ║ [Binary file data]                        ║
    ╚═════════════════════╤══════════════════════╝
                          │
                          ▼
    ┌──────────────────────────────────────────┐
    │ @app.post("/upload-dataset")             │
    │ (main.py)                                │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ┌──────────────────────────────────────────┐
    │ Receive file from request                │
    │ Validate file type (must be CSV)         │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ┌──────────────────────────────────────────┐
    │ df = pd.read_csv(file.file)              │
    │ Load into Pandas DataFrame               │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ┌──────────────────────────────────────────┐
    │ Extract metadata:                        │
    │ - shape = df.shape                       │
    │ - columns = df.columns.tolist()          │
    │ - dtypes = df.dtypes.to_dict()           │
    │ - preview = df.head().to_dict('records') │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ┌──────────────────────────────────────────┐
    │ Create JSON response                     │
    │ {                                        │
    │   "status": "success",                   │
    │   "shape": [1000, 15],                   │
    │   "columns": [...],                      │
    │   "dtypes": {...},                       │
    │   "preview": [...]                       │
    │ }                                        │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ╔═══════════════════════════════════════════╗
    ║ HTTP RESPONSE                             ║
    ║                                           ║
    ║ HTTP/1.1 200 OK                           ║
    ║ Content-Type: application/json            ║
    ║                                           ║
    ║ {"status": "success", ...}                ║
    ╚═════════════════════╤══════════════════════╝
                          │
                          ▼
    ┌──────────────────────────────────────────┐
    │ Axios .then() handler                    │
    │ (in DataUpload.tsx)                      │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ┌──────────────────────────────────────────┐
    │ setState(uploadedData)                   │
    │ setState(currentPage, 1)                 │
    │ setState(loading, false)                 │
    └──────────┬───────────────────────────────┘
               │
               ▼
    ┌──────────────────────────────────────────┐
    │ Component re-renders                     │
    │ Shows data preview in table               │
    └──────────┬───────────────────────────────┘
               │
               ▼
        ✅ SUCCESS
        User sees data preview
```

---

## Encryption Flow Diagram

### AES Encryption vs QKD_AES

```
┌─────────────────────────────────────────────────────┐
│ User clicks "Encrypt" in Dashboard                 │
│ Selected columns: ["age", "blood_pressure"]        │
│ Method: QKD_AES                                    │
│ Eve present: true                                  │
└──────────────┬──────────────────────────────────────┘
               │
               ▼
    ╔═════════════════════════════════════════════════╗
    ║ IF encryption_type == "QKD_AES"                ║
    ╚═════╤═══════════════════════════════════════════╝
          │
          ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 1: Run BB84 Quantum Protocol               │
    │                                                 │
    │ alice_bits = [1, 0, 1, 1, 0, ...]             │
    │ alice_bases = [⊕, ⊗, ⊕, ⊗, ⊕, ...]           │
    │                                                 │
    │ bob_bases = [⊕, ⊗, ⊗, ⊗, ⊕, ...]             │
    │ bob_measures = [1, 0, 1, 1, 0, ...]           │
    │                                                 │
    │ Sift (match bases):                            │
    │ sifted_key = [1, 0, _, _, 0, ...]            │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 2: Check for Eve (if eve_present=true)    │
    │                                                 │
    │ Eve tried to measure photons                   │
    │ Eve got some wrong (50% wrong rate)            │
    │ This changes Bob's measurements                │
    │ Error rate > threshold?                        │
    │ ├─ YES: eve_detected = True  🚨               │
    │ └─ NO: eve_detected = False  ✅               │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 3: Convert sifted_key to 32-byte AES key │
    │                                                 │
    │ sifted_bits = 256 bits (from BB84)             │
    │ aes_key = bytes_from_bits(sifted_bits)        │
    │ aes_key = 32 bytes (256 bits)                 │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 4: Encrypt with AES-256                   │
    │                                                 │
    │ For each column in ["age", "blood_pressure"]: │
    │   ├─ plaintext = str(value)                    │
    │   ├─ cipher = AES.new(aes_key, AES.MODE_CBC)  │
    │   └─ ciphertext = cipher.encrypt(plaintext)    │
    │       Save ciphertext to encrypted column      │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ╔═════════════════════════════════════════════════╗
    ║ ELSE (encryption_type == "AES")                ║
    ╚═════╤═══════════════════════════════════════════╝
          │
          ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 1: Generate Random 256-bit Key            │
    │                                                 │
    │ aes_key = get_random_bytes(32)                 │
    │ eve_detected = False (no quantum check)        │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 2: Encrypt with AES-256                   │
    │                                                 │
    │ For each column in ["age", "blood_pressure"]: │
    │   ├─ plaintext = str(value)                    │
    │   ├─ cipher = AES.new(aes_key, AES.MODE_CBC)  │
    │   └─ ciphertext = cipher.encrypt(plaintext)    │
    │       Save ciphertext to encrypted column      │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ┌─────────────────────────────────────────────────┐
    │ (Both paths converge here)                     │
    │                                                 │
    │ Step 3: Measure Performance                     │
    │                                                 │
    │ elapsed_time = time.time() - start_time        │
    │ cpu_usage = psutil.cpu_percent()               │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 4: Log Results                            │
    │                                                 │
    │ log_entry = {                                  │
    │   "id": uuid.uuid4(),                          │
    │   "method": "QKD_AES",                         │
    │   "columns": 2,                                │
    │   "total_time": 2.345,                         │
    │   "cpu_usage": 45.2,                           │
    │   "qkd_used": "Yes",                           │
    │   "eve_detected": "True"                       │
    │ }                                              │
    │                                                 │
    │ Append to performance_log.csv                  │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 5: Save Encrypted Dataset                 │
    │                                                 │
    │ df.to_csv("results/encrypted_dataset_QKD.csv") │
    └──────────┬────────────────────────────────────┘
               │
               ▼
    ┌─────────────────────────────────────────────────┐
    │ Step 6: Return JSON Response                   │
    │                                                 │
    │ {                                              │
    │   "status": "success",                         │
    │   "encrypted_data": {...},                     │
    │   "metrics": log_entry                         │
    │ }                                              │
    └──────────┬────────────────────────────────────┘
               │
               ▼ (Send to frontend)
        ✅ ENCRYPTION COMPLETE
        User sees encrypted data
        Metrics displayed in charts
```

---

## Component Interaction Diagram

```
┌────────────────────────────────────────────────────────────┐
│                      App.tsx (Root)                        │
│                   (Global State)                           │
│  ┌──────────────────────────────────────────────────────┐ │
│  │ state = {                                            │ │
│  │   apiService,                                        │ │
│  │   columns,                                           │ │
│  │   metrics,                                           │ │
│  │   encryptedDataAvailable,                            │ │
│  │   currentTab                                         │ │
│  │ }                                                    │ │
│  └──────────────────────────────────────────────────────┘ │
│          ▲                                 │                │
│          │                                 │                │
│    ┌─────┴──────┐                  ┌──────▼──────────┐    │
│    │ Props In   │                  │ Props Out      │    │
│    │ (from      │                  │ (to children)  │    │
│    │ children)  │                  │                │    │
│    └────────────┘                  └────────────────┘    │
│          ▲                                 │                │
│          │                                 │                │
│    ┌─────┴─────────────────────────────────▼────┐         │
│    │                                            │         │
│    │  Tab Routing & Navigation                  │         │
│    │  - currentTab state                        │         │
│    │  - handleTabChange                         │         │
│    │                                            │         │
│    └────────────────────────────────────────────┘         │
│    ▲                                            ▲          │
│    │                                            │          │
│    │   ┌──────────────────────────────────────┐ │        │
│    │   │                                      │ │        │
│    │   ▼ Tab === 'upload'               Tab === 'encrypt'│
│    │  ┌────────────────────────────────┐ ┌────────────────┐
│    │  │ DataUpload.tsx                 │ │ EncryptionDash.│
│    │  │                                │ │                │
│    │  │ Props:                         │ │ Props:         │
│    │  │ - onUploadSuccess()            │ │ - columns      │
│    │  │ - apiService                   │ │ - apiService   │
│    │  │                                │ │ - onEncSuccess │
│    │  │ Callbacks:                     │ │                │
│    │  │ - setState(columns)            │ │ Callbacks:     │
│    │  │ - setState(metrics)            │ │ - setState()   │
│    │  └────────────────────────────────┘ └────────────────┘
│    │                                            │         │
│    │   ┌──────────────────────────────────────┐ │        │
│    │   │                                      │ │        │
│    │   ▼ Tab === 'metrics'             Tab === 'results'
│    │  ┌────────────────────────────────┐ ┌────────────────┐
│    │  │ MetricsVisualization.tsx       │ │ ResultsViewer. │
│    │  │                                │ │                │
│    │  │ Props:                         │ │ Props:         │
│    │  │ - metrics                      │ │ - apiService   │
│    │  │ - apiService                   │ │ - encrypted    │
│    │  │                                │ │   DataAvailable│
│    │  │ Displays:                      │ │                │
│    │  │ - Bar charts                   │ │ Displays:      │
│    │  │ - Line charts                  │ │ - Data table   │
│    │  │ - Pie charts                   │ │ - Pagination   │
│    │  │ - Performance table            │ │ - Export btn   │
│    │  └────────────────────────────────┘ └────────────────┘
│    │                                                       │
│    └───────────────────────────────────────────────────────┘
│
└────────────────────────────────────────────────────────────┘

Also in App.tsx:
    ┌─────────────────────────────────┐
    │ SecurityStatus.tsx              │
    │ Real-time monitoring            │
    │ Polls every 5 seconds           │
    │ No props needed (uses context)  │
    └─────────────────────────────────┘
```

---

## Data Flow Timeline

```
TIME    ACTION                          STATE                  COMPONENT
────────────────────────────────────────────────────────────────────────

T0      User loads page                 columns = []           App.tsx
        (Initial render)                metrics = null
                                        currentTab = 'upload'

T1      User selects CSV file           [no change]            DataUpload
        "health_data.csv"               

T2      User clicks Upload              [loading]              DataUpload
                                        
T3      File sent to backend            [uploading...]         Network
        POST /upload-dataset
        
T4      Backend processes CSV           [on backend]           FastAPI
        Pandas reads file
        
T5      Response received               columns = [             DataUpload
                                        'id', 'age', ...
                                        ]
                                        uploadedData = {...}
        
T6      User sees preview               [display updated]      DataUpload
        Data visible on screen                                 (re-renders)
        
T7      User navigates to Encrypt       currentTab =            App.tsx
        Dashboard tab                   'encrypt'
        
T8      User selects columns            selectedColumns =       Encryption
        & method (QKD_AES)              ['age', 'bp']         Dashboard
                                        encryptionType = 
                                        'QKD_AES'
        
T9      User clicks Encrypt             phase = 'encrypting'   Encryption
                                        loading = true         Dashboard
        
T10     Encryption request sent         [sending...]           Network
        POST /encrypt
        
T11     Backend runs BB84               [processing...]        FastAPI
        Generates quantum key
        Runs encryption algorithm
        
T12     Backend measures metrics        [logging...]           FastAPI
        Saves results to CSV
        
T13     Response with results           encryptionResult =     Network
        & metrics received              {...encrypted_data...}
                                        metrics = {...}
        
T14     Frontend updates state          phase = 'complete'     Encryption
                                        loading = false        Dashboard
        
T15     User sees success message       [display updated]      Encryption
                                        Dashboard
                                        (re-renders)
        
T16     User clicks Metrics tab         currentTab =            App.tsx
                                        'metrics'
        
T17     Metrics component renders       [new charts]           Metrics
        Charts display data             Visualization
        Tables show logs                (re-renders)
        
T18     User clicks Results tab         currentTab =            App.tsx
                                        'results'
        
T19     Results component fetches       [loading...]           ResultsViewer
        encrypted data
        GET /encrypted-results
        
T20     Results displayed               encryptedData =        ResultsViewer
                                        {...}
                                        (re-renders with
                                        paginated table)
        
T21     Security status updates         Real-time              Security
        (auto polling every 5s)         refresh                Status
```

---

## Error Handling Flow

```
USER ACTION
    │
    ▼
TRY: Execute code block
    ├─ File validation
    ├─ API request
    ├─ Data processing
    └─ Response handling
    │
    └─ ERROR OCCURS
        │
        ▼
    CATCH: Error handler
        ├─ Log error to console
        ├─ Extract error message
        ├─ Create user-friendly message
        └─ Update state: setError(message)
            │
            ▼
        Component re-renders
        │
        ▼
        Display error message to user
        ├─ Red alert box
        ├─ Clear error button
        └─ Suggestion to retry
```

---

**These diagrams help visualize how your application works from start to finish! 📊✨**
