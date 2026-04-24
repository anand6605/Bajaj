# Deployment Guide

This guide provides step-by-step instructions to deploy the SRM Full Stack Challenge application.

## Quick Start

### Option 1: Deploy Backend & Frontend to Separate Platforms (Recommended)

#### Backend Deployment (Render.com)

1. **Create Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

2. **Create New Web Service**
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repository
   - Configure:
     - Name: `srm-fullstack-api`
     - Environment: `Node`
     - Build Command: `npm install`
     - Start Command: `npm start`
     - Root Directory: `backend`

3. **Set Environment Variables**
   - In Render dashboard, go to Environment
   - Add: `PORT=5000`
   - Add: `NODE_ENV=production`

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Your backend URL will be: `https://srm-fullstack-api.onrender.com`

#### Frontend Deployment (Vercel)

1. **Deploy with Vercel CLI**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Or Deploy via Vercel Dashboard**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Configure:
     - Framework: React
     - Root Directory: `frontend`
   - Add Environment Variable:
     - Name: `VITE_API_URL`
     - Value: `https://srm-fullstack-api.onrender.com` (your backend URL)

3. **Deploy**
   - Click "Deploy"
   - Your frontend URL will be: `https://srm-fullstack.vercel.app`

### Option 2: Full Stack on Railway.app

1. **Create Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your repository

3. **Add Services**
   - Add Node.js service for backend
   - Add Node.js service for frontend

4. **Configure Backend**
   - Set start command: `cd backend && npm start`
   - Set PORT to 5000

5. **Configure Frontend**
   - Set build command: `cd frontend && npm run build`
   - Set start command: `cd frontend && npm run preview`

### Option 3: Deploy to Netlify

#### Backend (Function)

1. Go to [netlify.com](https://netlify.com)
2. Connect your GitHub repository
3. Configure:
   - Build command: `npm --prefix backend install`
   - Publish directory: `backend/dist`
   - Functions directory: `backend`

#### Frontend

1. In same Netlify site
2. Add environment variable:
   - `VITE_API_URL`: Your backend URL

## Post-Deployment Steps

### 1. Update Identity Information

Before final submission, update the identity fields in [backend/bfhlRoute.js](backend/bfhlRoute.js):

```javascript
const response = {
  user_id: "yourname_ddmmyyyy",        // Format: firstname_ddmmyyyy
  email_id: "your.email@college.edu",  // Your college email
  college_roll_number: "YOUR_ROLL",    // Your roll number
  // ... rest of response
};
```

### 2. Test Deployed API

```bash
curl -X POST https://your-backend-url/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data":["A->B","A->C","B->D"]}'
```

### 3. Verify CORS

Your backend should return CORS headers:
```
Access-Control-Allow-Origin: *
```

### 4. Test Frontend

- Visit your frontend URL
- Submit test data
- Verify API responses appear correctly

## GitHub Repository Setup

### Initialize Git

```bash
cd "path/to/Bajaj Challange"
git init
git add .
git commit -m "Initial commit: SRM Full Stack Challenge"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/srm-challenge.git
git push -u origin main
```

### .gitignore

Already configured in the project. Key ignored files:
- `node_modules/`
- `.env`
- `dist/`
- `.DS_Store`
- `*.log`

## Environment Variables Summary

### Backend (.env)
```
PORT=5000
NODE_ENV=production
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend-url.com
```

## Troubleshooting Deployment

### Backend Issues

**Port already in use**
```bash
# Try different port
PORT=3001 npm start
```

**Module not found**
```bash
cd backend
npm install
```

**CORS errors**
- Verify CORS middleware is in app.js
- Check that frontend is whitelisted

### Frontend Issues

**API not found**
- Check `VITE_API_URL` environment variable
- Verify backend is running
- Check browser console for network errors

**Build fails**
```bash
cd frontend
npm install
npm run build
```

**Production mode issues**
- Clear browser cache
- Check console for errors: `npm run build` first

## Performance Optimization

### Backend
- ✅ Algorithms optimized for O(V + E) complexity
- ✅ Handles 50+ nodes under 3 seconds
- ✅ No unnecessary data copying

### Frontend
- ✅ React components optimized with hooks
- ✅ CSS optimized for fast rendering
- ✅ Lazy loading for large responses

## Security Checklist

- ✅ All inputs validated on backend
- ✅ CORS properly configured
- ✅ No hardcoded secrets in code
- ✅ Environment variables for sensitive data
- ✅ Error messages don't expose internals

## Monitoring

### View Logs

**Render:**
```
Dashboard > Service > Logs tab
```

**Vercel:**
```
Dashboard > Project > Deployments > Logs
```

**Railway:**
```
Project > Logs
```

### Common Issues to Monitor

1. Out of memory errors
2. Timeout on /bfhl endpoint
3. CORS errors in browser console
4. Database connection errors

## Submission Checklist

Before submitting, verify:

- [ ] Backend deployed and responding at `/bfhl`
- [ ] Frontend deployed and accessible
- [ ] Identity fields (user_id, email, roll) are updated
- [ ] API responds correctly with sample data
- [ ] CORS enabled on backend
- [ ] GitHub repository is public
- [ ] README.md is complete
- [ ] No hardcoded credentials
- [ ] Response time under 3 seconds
- [ ] All edge cases handled

## Support

For deployment issues:

1. Check service logs
2. Verify environment variables
3. Test endpoint with curl
4. Check browser developer console
5. Review error messages carefully

## Example Deployed URLs

Format for submission:
- Backend API: `https://your-backend.com`
- Frontend: `https://your-frontend.com`
- GitHub: `https://github.com/username/repo`

The evaluator will call: `POST https://your-backend.com/bfhl`

---

**Good luck with your submission!**
