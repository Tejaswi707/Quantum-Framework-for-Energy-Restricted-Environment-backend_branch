# Testing Encryption Key Display & History Feature

## Overview
This guide walks you through testing the enhanced encryption features:
1. ✅ **Encryption Key Display** - View encryption keys in the dashboard
2. ✅ **Encryption History** - Track all encryption operations with metadata
3. ✅ **Key Download** - Download encryption keys for backup
4. ✅ **Data Export** - Export encrypted data as CSV

## Prerequisites
- Backend running on `http://0.0.0.0:8000`
- Frontend running on `http://localhost:3000`
- Sample data: `health_data.csv` with columns like `BloodPressure`, `Glucose`, etc.

## Step-by-Step Testing

### 1. Load Data & Select Encryption Method
```
1. Open http://localhost:3000 in your browser
2. Upload health_data.csv using the DataUpload component
3. You should see columns available for encryption
```

### 2. Test Classical AES Encryption
```
Steps:
1. Go to Encryption Dashboard
2. Select "🔒 Classical AES" method
3. Select columns: "BloodPressure", "Glucose", "BMI"
4. Click "Encrypt Data"
5. Wait for encryption to complete

Expected Results:
- Encryption completes successfully
- Encryption key displayed in read-only input field
- Copy button works (copies key to clipboard)
- CPU usage shows realistic percentage (e.g., 1.32%)
- Encryption time shows (e.g., 0.0320s)
```

### 3. Test QKD/Quantum Encryption
```
Steps:
1. Go to Encryption Dashboard
2. Select "⚛️ QKD-AES (Quantum)" method
3. Select same columns
4. Click "Encrypt Data"

Expected Results:
- BB84 protocol executes successfully
- Encryption key displayed (256-bit hex string)
- QBER calculated (0% for secure channel)
- CPU usage slightly higher than AES (e.g., 1.89%)
- Successful encryption without eavesdropping detection
```

### 4. Test Eavesdropping Detection
```
Steps:
1. Select "⚛️ QKD-AES (Quantum)" method
2. CHECK the checkbox: "🕵️ Simulate Eavesdropper (Eve)"
3. Click "Encrypt Data"

Expected Results:
- Eavesdropping detected message appears
- QBER calculated (15-25% range indicates Eve)
- Error message: "🚨 Eavesdropping detected on quantum channel!"
- Encryption aborted for security
```

### 5. Verify Encryption History Tab
```
Steps:
1. After successful encryption, go to Results Viewer
2. Click the "📜 Encryption History" tab

Expected Output:
History card shows:
- Encryption type (🔒 Classical AES or ⚛️ BB84-QKD)
- Timestamp of encryption
- Columns encrypted: ["BloodPressure", "Glucose", "BMI"]
- Rows encrypted: (e.g., 768)
- Encryption time: 0.0320s
- CPU usage: 1.32%
- Key preview: (first 20 chars of key)
- Download Key button

Each card has a "📥 Download Key" button
```

### 6. Test Key Download
```
Steps:
1. In Encryption History tab
2. Click "📥 Download Key" button on a history card
3. File should download as: AES_key_<timestamp>.txt or BB84-QKD_key_<timestamp>.txt

Expected:
- Browser downloads text file
- File contains full encryption key
- Can open and verify key integrity
```

### 7. Test Data Export
```
Steps:
1. In "📊 Encrypted Data" tab
2. Click "💾 Export as CSV" button
3. File downloads as: encrypted_data.csv

Expected:
- CSV file downloads successfully
- Contains encrypted values from selected columns
- Can open in Excel/spreadsheet application
```

### 8. Test Multiple Encryptions
```
Steps:
1. Perform encryption with different:
   - Column combinations
   - Encryption methods (AES vs QKD)
   - Different eve_present settings
2. Each operation should add to history

Expected:
- History shows up to 20 most recent encryptions
- Older entries are preserved
- Timestamps show correct ordering
- Multiple Download Key buttons available
```

## Data Verification

### Check Browser Storage (DevTools)
```
1. Open Developer Tools (F12)
2. Go to Application tab
3. Look for "encryptionHistory" in LocalStorage
4. Should see JSON array with encryption records
```

Example structure:
```json
[
  {
    "id": "enc-1706234567890",
    "timestamp": "1/26/2024, 2:30:45 PM",
    "encryptionType": "Classical",
    "method": "AES-256-CBC",
    "columnsEncrypted": ["BloodPressure", "Glucose", "BMI"],
    "rowsEncrypted": 768,
    "encryptionTime": 0.032,
    "cpuUsage": 1.32,
    "key": "a1b2c3d4e5f6..."
  }
]
```

## Performance Benchmarks

### Expected CPU Usage
- **Classical AES**: 1.2% - 1.5%
- **Quantum AES**: 1.7% - 2.0%
- **Eavesdropping Detection**: Similar to normal operation

### Expected Timing
- **AES Encryption**: 0.025s - 0.035s
- **QKD Key Generation**: 0.05s - 0.065s
- **Total QKD Encryption**: 0.055s - 0.070s

## Features Implemented

✅ **Encryption Key Display**
- Shows in dashboard after successful encryption
- Copy-to-clipboard functionality
- Read-only input field prevents accidental modification

✅ **Encryption History**
- Stored in browser's localStorage
- Persists across page refreshes
- Up to 20 most recent entries maintained
- Shows encryption type, columns, time, CPU metrics

✅ **Key Download**
- Download button in history card
- Saves as .txt file with timestamp
- Useful for backup/archival purposes

✅ **Data Export**
- Export encrypted data as CSV
- Works with pagination
- Full dataset exported, not just visible page

✅ **Eavesdropping Detection**
- QKD: QBER calculation shows 0% (secure) or 20-27% (Eve detected)
- Classical: Simulates channel eavesdropping with error injection
- Security status displayed in results

## Troubleshooting

### Issue: "No encryption history yet"
**Solution**: Perform at least one encryption operation first

### Issue: History not showing after page refresh
**Solution**: Check browser's localStorage is enabled (not private/incognito mode)

### Issue: Key download creates empty file
**Solution**: Ensure encryption key is properly returned from API

### Issue: Encryption fails with error
**Solution**: 
1. Check backend is running (http://0.0.0.0:8000)
2. Verify CORS is enabled in FastAPI
3. Check console for detailed error messages

### Issue: CPU metrics show 0%
**Solution**: This is a known behavior for very fast operations - expected for encrypted operations

## Browser Compatibility
- ✅ Chrome/Edge (Chromium-based)
- ✅ Firefox
- ✅ Safari
- ⚠️ Private/Incognito mode may not persist history

---

## Next Steps
1. Test with different datasets
2. Verify large file encryption performance
3. Test cross-browser compatibility
4. Validate key integrity in downloads
