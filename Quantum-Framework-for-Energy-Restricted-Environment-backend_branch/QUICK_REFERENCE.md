# 🚀 Quick Reference Guide

## Installation (5 minutes)

### Backend
```bash
cd api
python -m venv venv
source venv/bin/activate  # Windows: .\venv\Scripts\Activate
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm start
```

**Result:** Open http://localhost:3000 ✅

---

## Core Workflow

### 1. Upload Data
```
📤 Upload Data tab → Select CSV → Verify preview
```

### 2. Choose Method
```
Choose: 🔒 Classical AES  OR  ⚛️ QKD-AES
Enable Eve sim (optional for QKD)
```

### 3. Select & Encrypt
```
Select columns → Click 🔐 Encrypt Data
Wait for completion → View results
```

### 4. Analyze & Export
```
📊 Metrics tab → Review charts
📋 Results tab → Download CSV
🛡️ Security tab → Check status
```

---

## API Quick Reference

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/health` | GET | Check status |
| `/upload` | POST | Upload CSV |
| `/encrypt` | POST | Encrypt data |
| `/decrypt` | POST | Decrypt data |
| `/results/encrypted` | GET | Get encrypted data |
| `/results/metrics` | GET | Get metrics |
| `/security/status` | GET | Get security info |
| `/performance-logs` | GET | Get history |

**Docs:** http://localhost:8000/docs

---

## File Locations

| Purpose | Path |
|---------|------|
| Backend code | `api/main.py` |
| Frontend code | `frontend/src/App.tsx` |
| API client | `frontend/src/services/api.ts` |
| Components | `frontend/src/components/` |
| Styles | `frontend/src/styles/` |
| Docs | `README.md`, `GETTING_STARTED.md`, `DEPLOYMENT.md` |

---

## Environment Setup

### Create .env (Backend)
```
cd api
cp .env.example .env
# Edit .env with your settings
```

### Frontend already configured
```
No .env needed for development
API_BASE_URL hardcoded to localhost:8000
```

---

## Common Commands

### Backend
```bash
# Start
python -m uvicorn main:app --reload

# Different port
python -m uvicorn main:app --port 8001

# Production
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

### Frontend
```bash
# Start
npm start

# Build
npm run build

# Test
npm test

# Different port
npm start -- --port 3001
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | Use different port or kill process |
| Module not found | Run `pip install -r requirements.txt` or `npm install` |
| CORS error | Check browser console, verify backend CORS |
| API not responding | Check if backend running on port 8000 |
| Encryption fails | Use numeric columns only |
| No metrics | Perform encryption first |

---

## Performance Tips

### Encryption Speed
- Classical AES: Faster ⚡
- QKD-AES: More secure 🛡️

### Data Size Recommendations
- Small: < 100 rows → Any method
- Medium: 100-1000 rows → Both work
- Large: > 1000 rows → Classical AES preferred

### Testing
- Always test with small dataset first
- Monitor CPU usage while encrypting
- Check QKD error rates (< 1% is good)

---

## Features Summary

| Feature | Classical AES | QKD-AES |
|---------|---------------|---------|
| Speed | ⚡ Very fast | 🔄 Medium |
| Security | 🔒 Good | 🛡️ Excellent |
| Quantum Safe | ❌ No | ✅ Yes |
| Eve Detection | ❌ No | ✅ Yes |
| Key Exchange | Direct | Protocol |
| CPU Usage | 2-3% | 3-5% |

---

## File Editing Guide

### To change API settings
Edit: `api/main.py` (lines 1-50)

### To change UI colors
Edit: `frontend/src/App.css` (lines 6-20)

### To add new endpoint
Edit: `api/main.py` (add function with @app.post or @app.get)

### To add new component
1. Create file in `frontend/src/components/`
2. Import in `App.tsx`
3. Add CSS in `frontend/src/styles/`
4. Import CSS in component

---

## Deployment Checklist

- [ ] Update .env with production settings
- [ ] Set DEBUG=False
- [ ] Build frontend: `npm run build`
- [ ] Test all features
- [ ] Check API docs
- [ ] Set up database
- [ ] Configure CORS
- [ ] Enable HTTPS
- [ ] Set up monitoring
- [ ] Deploy!

---

## Data Format

### Expected CSV
```csv
Column1,Column2,Column3
123.45,678.90,234.56
111.22,333.44,555.66
```

### Supported Types
- Integers ✅
- Floats ✅
- Strings ⚠️ (will be encrypted as-is)
- Dates ⚠️ (convert to numeric first)

---

## Security Notes

🔐 **Remember:**
- Don't share encryption keys
- Keep .env file private
- Use HTTPS in production
- Rotate keys regularly
- Monitor for eavesdropping

---

## Learning Path

1. **Start:** Run both apps locally
2. **Explore:** Click through all tabs
3. **Test:** Try AES and QKD
4. **Analyze:** Review metrics
5. **Customize:** Modify UI/settings
6. **Deploy:** Follow DEPLOYMENT.md

---

## Quick Test Scenario

```
1. Start both apps
2. Upload health_data.csv
3. Select Classical AES
4. Select both columns
5. Click Encrypt (should be 10-50ms)
6. Click Decrypt (should show original)
7. Go to Metrics tab
8. View performance chart
9. Download results
```

**Expected result:** ✅ Complete successfully

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl/Cmd+C | Stop server |
| Ctrl/Cmd+Z | Undo (in form) |
| Ctrl/Cmd+Shift+J | Developer console |
| F12 | DevTools |
| Ctrl/Cmd+K | Search (in browser) |

---

## Resources

- **API Docs:** http://localhost:8000/docs
- **Frontend:** http://localhost:3000
- **Code:** Check `api/main.py`, `frontend/src/`
- **Docs:** README.md, GETTING_STARTED.md
- **Help:** Review error messages in console

---

## One-Liner Start Commands

```bash
# Backend (run in api folder)
python -m uvicorn main:app --reload

# Frontend (run in frontend folder)
npm start

# Both at once (from root in different terminals)
cd api && python -m uvicorn main:app --reload & cd frontend && npm start
```

---

## Quick Facts

- ⚛️ **Tech:** React, TypeScript, FastAPI, Recharts
- 🔐 **Encryption:** AES-256 + QKD (BB84)
- 📊 **Charts:** 4 visualization types
- 🛡️ **Security:** CORS, input validation, env vars
- 🚀 **Performance:** Optimized for energy-restricted environments
- 📱 **Responsive:** Works on desktop and tablet
- 🎨 **Design:** Modern dark theme with gradients
- 📦 **Deployment:** Docker, Heroku, AWS, GCP ready

---

## Next Steps

1. **Today:** Get it running locally ✅
2. **Tomorrow:** Test all features
3. **This week:** Deploy to staging
4. **Next week:** Production deployment

---

**Questions? Check GETTING_STARTED.md for detailed setup guide!**

*Happy encrypting! 🔐🚀*
