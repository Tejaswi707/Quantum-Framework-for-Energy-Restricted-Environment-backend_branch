# Quantum Encryption Framework - Deployment Guide

## 🚀 Deployment Options

### 1. Local Development Deployment

Perfect for testing and development.

**Backend:**
```bash
cd api
python -m venv venv
source venv/bin/activate  # or .\venv\Scripts\Activate on Windows
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm start
```

---

### 2. Production Deployment

#### Option A: Docker Deployment

**Create Dockerfile for Backend:**

```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY api/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Create Dockerfile for Frontend:**

```dockerfile
FROM node:16-alpine AS builder

WORKDIR /app
COPY frontend/package*.json ./
RUN npm install
COPY frontend .
RUN npm run build

FROM node:16-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
```

**Docker Compose:**

```yaml
version: '3.8'

services:
  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    ports:
      - "8000:8000"
    environment:
      - FASTAPI_ENV=production
      - DATABASE_URL=postgresql://user:password@db:5432/quantum
    depends_on:
      - db
    restart: unless-stopped

  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    ports:
      - "80:3000"
    environment:
      - REACT_APP_API_URL=http://localhost:8000
    depends_on:
      - backend
    restart: unless-stopped

  db:
    image: postgres:13
    environment:
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=quantum
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

volumes:
  postgres_data:
```

**Run with Docker Compose:**
```bash
docker-compose up -d
```

---

#### Option B: Heroku Deployment

**Create `Procfile`:**
```
web: uvicorn api.main:app --host 0.0.0.0 --port $PORT
```

**Create `runtime.txt`:**
```
python-3.9.16
```

**Deploy:**
```bash
heroku login
heroku create your-app-name
git push heroku main
heroku open
```

---

#### Option C: AWS Deployment

**Using EC2:**

1. Launch EC2 Instance (Ubuntu 20.04)
2. Connect via SSH
3. Install dependencies:
   ```bash
   sudo apt-get update
   sudo apt-get install python3-pip npm nginx
   ```

4. Clone repository and setup:
   ```bash
   git clone your-repo-url
   cd Quantum-Framework-for-Energy-Restricted-Environment-backend_branch
   
   # Backend
   cd api
   python3 -m venv venv
   source venv/bin/activate
   pip install -r requirements.txt
   
   # Frontend
   cd ../frontend
   npm install
   npm run build
   ```

5. Configure Nginx as reverse proxy:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
       }

       location /api {
           proxy_pass http://localhost:8000;
       }
   }
   ```

---

#### Option D: Google Cloud Run

**Backend deployment:**
```bash
cd api

# Create .gcloudignore
cat > .gcloudignore << EOF
__pycache__
*.pyc
.env
venv/
EOF

# Deploy
gcloud run deploy quantum-encryption-api \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

**Frontend deployment:**
```bash
cd frontend
npm run build
firebase deploy
```

---

### 3. Azure App Service Deployment

**Backend:**
```bash
az webapp create --resource-group myGroup --plan myPlan \
  --name quantum-encryption-api --runtime "PYTHON:3.9"

# Deploy
az webapp up --name quantum-encryption-api --runtime "PYTHON:3.9"
```

**Frontend:**
```bash
az staticwebapp create --name quantum-encryption-ui \
  --resource-group myGroup --source . \
  --location centralus
```

---

## 📋 Pre-Deployment Checklist

### Backend
- [ ] Update SECRET_KEY in production
- [ ] Configure CORS for frontend domain
- [ ] Set DEBUG=False
- [ ] Configure database (PostgreSQL recommended)
- [ ] Set up SSL certificates
- [ ] Configure logging
- [ ] Test all API endpoints
- [ ] Load testing (check performance)
- [ ] Security scan (vulnerabilities)
- [ ] Database backups configured

### Frontend
- [ ] Update API_BASE_URL to production backend
- [ ] Set DEBUG=false
- [ ] Build optimization (npm run build)
- [ ] Configure environment variables
- [ ] Test all components
- [ ] Check for console errors
- [ ] Optimize images and bundles
- [ ] Configure caching headers
- [ ] Enable compression

### Infrastructure
- [ ] SSL/TLS certificates
- [ ] Firewall rules configured
- [ ] Load balancer setup
- [ ] Auto-scaling policies
- [ ] Monitoring and alerts
- [ ] Backup strategy
- [ ] Disaster recovery plan
- [ ] CDN configuration (if needed)

---

## 🔒 Security Hardening

### Backend Security

1. **Update FastAPI settings:**
```python
app = FastAPI(
    title="Quantum Encryption",
    docs_url="/api/docs",  # Move from /docs
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json"
)

# Add security headers
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    return response
```

2. **Rate limiting:**
```bash
pip install slowapi
```

3. **Input validation:**
- Validate file sizes
- Check file types
- Sanitize paths

### Frontend Security

1. **Environment variables:**
   - Never expose secrets in frontend code
   - Use .env.local (git ignored)

2. **API calls:**
   - Validate responses
   - Handle errors gracefully
   - Use HTTPS only

3. **Dependencies:**
   - Regular npm audit
   - Update packages monthly
   - Review security advisories

---

## 📊 Monitoring & Logging

### Backend Logging
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('app.log'),
        logging.StreamHandler()
    ]
)
```

### Frontend Error Tracking
```typescript
// Use Sentry for error tracking
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: process.env.NODE_ENV,
});
```

### Performance Monitoring
- Use APM tools (New Relic, DataDog)
- Monitor encryption times
- Track CPU usage patterns
- Alert on anomalies

---

## 🔄 Continuous Deployment (CI/CD)

### GitHub Actions Example

**.github/workflows/deploy.yml:**
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Run tests
      run: |
        cd api
        python -m pytest
    
    - name: Deploy to production
      run: |
        # Your deployment commands
        echo "Deploying..."
```

---

## 🚨 Rollback Plan

If deployment fails:

1. **Quick Rollback:**
   ```bash
   docker-compose down
   git checkout previous-commit
   docker-compose up -d
   ```

2. **Database Rollback:**
   ```bash
   # Restore from backup
   pg_restore -d quantum_db backup.sql
   ```

3. **Frontend Rollback:**
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

---

## 📈 Post-Deployment

1. **Smoke tests:** Verify core functionality
2. **Performance testing:** Check response times
3. **Security scanning:** Run vulnerability scans
4. **User acceptance testing:** Get stakeholder sign-off
5. **Documentation:** Update deployment guides
6. **Monitoring:** Set up alerts and dashboards

---

**For production deployments, always test in staging first!** 🎯
