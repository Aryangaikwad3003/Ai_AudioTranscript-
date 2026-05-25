# 🚀 Quick Start Guide

## 1️⃣ Get API Keys

### Sarvam.ai
- Go to: https://dashboard.sarvam.ai/
- Sign up / Login
- Create API Key
- Copy the key

### Gnani.ai
- Go to: https://www.gnani.ai/api
- Register for developer access
- Get your Access Key and Token
- Copy both values

## 2️⃣ Set Up Environment

Open `.env` file in this folder and replace the placeholders:

```env
SARVAM_API_KEY=paste_your_key_here
GNANI_ACCESS_KEY=paste_your_key_here
GNANI_TOKEN=paste_your_token_here
```

**Save the file.**

## 3️⃣ Install Dependencies

Open PowerShell in this folder and run:

```powershell
npm install
```

Wait for it to complete (1-2 minutes first time).

## 4️⃣ Start Server

```powershell
npm start
```

You should see a banner showing:
```
✅ Server running on http://localhost:3000
```

## 5️⃣ Open Application

Open your browser and go to:
```
http://localhost:3000
```

You should see the Compliance Monitor app!

## 6️⃣ Use the App

1. Select **Gnani.ai** or **Sarvam.ai**
2. Choose audio **language**
3. For Sarvam, select **transcription mode** (if needed)
4. **Drag & drop** your audio file
5. Click **"Transcribe & Analyze"**
6. View results and **export** if needed

## ✅ How to Verify It Works

When the app loads, check the header:
- **✅ Server connected** = Everything is working!
- **❌ Cannot connect to server** = Server not running

## 🛑 To Stop the Server

Press `CTRL+C` in PowerShell

## 📁 Files Explained

| File | Purpose |
|------|---------|
| `server.js` | Backend server (Node.js) |
| `compliance-monitor.html` | Web interface |
| `.env` | **Your API keys (SECRET)** |
| `package.json` | Dependencies list |
| `README.md` | Full documentation |

## 🔐 Important

- **Never share your `.env` file**
- **Never commit `.env` to Git** (already in .gitignore)
- API keys are secret!

---

**Having issues?** See the troubleshooting section in README.md
