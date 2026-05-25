# Sales Call Compliance Monitor - Backend Setup

A secure, server-based solution for transcribing audio calls and detecting prohibited keywords using Gnani.ai and Sarvam.ai APIs.

## 📁 Project Structure

```
Transcript/
├── server.js                 # Express.js backend server
├── compliance-monitor.html   # Frontend (served by server)
├── package.json              # Node.js dependencies
├── .env                      # API keys (NEVER commit this!)
├── .env.example              # Template for .env
└── .gitignore                # Git configuration
```

## 🔐 Secure API Key Storage

Your API keys are stored in a `.env` file on the backend server, **never exposed to the frontend**.

### Setup Instructions

#### 1. **Install Node.js Dependencies**

```bash
npm install
```

This installs:
- **express**: Web framework
- **cors**: Cross-origin requests support
- **dotenv**: Environment variable management
- **multer**: File upload handling

#### 2. **Configure Your API Keys**

Open the `.env` file in the `Transcript` folder:

```bash
# Windows PowerShell
code .env

# Or open manually
notepad .env
```

Replace the placeholder values with your actual API keys:

```env
PORT=3000

# Sarvam.ai - Get from https://dashboard.sarvam.ai/
SARVAM_API_KEY=your_actual_sarvam_key_here

# Gnani.ai - Get from https://www.gnani.ai/api
GNANI_ACCESS_KEY=your_actual_gnani_access_key_here
GNANI_TOKEN=your_actual_gnani_token_here
```

#### 3. **Start the Server**

```bash
npm start
```

You should see:
```
╔════════════════════════════════════════════════════╗
║  Sales Call Compliance Monitor - Backend Server   ║
╚════════════════════════════════════════════════════╝

✅ Server running on http://localhost:3000
📁 Open: http://localhost:3000

📋 API Endpoints:
  - POST /api/transcribe/sarvam  (Sarvam.ai transcription)
  - POST /api/transcribe/gnani    (Gnani.ai transcription)
  - GET  /api/health             (Health check)

🔐 Configuration Status:
  ✅ Sarvam.ai API Key
  ✅ Gnani.ai Access Key
  ✅ Gnani.ai Token
```

#### 4. **Open the Application**

Open your browser and go to:
```
http://localhost:3000
```

## 🔑 Where to Get Your API Keys

### Sarvam.ai
1. Visit https://dashboard.sarvam.ai/
2. Sign up or login
3. Go to **API Keys** section
4. Create a new subscription key
5. Copy the key and paste it in `.env` as `SARVAM_API_KEY`

### Gnani.ai
1. Visit https://www.gnani.ai/api
2. Register for developer access
3. Get your **Access Key** and **Token**
4. Paste them in `.env` as:
   - `GNANI_ACCESS_KEY`
   - `GNANI_TOKEN`

## 📊 How It Works

1. **Frontend** (HTML) - User uploads audio file and selects options
2. **Server** (Node.js) - Receives file, reads API keys from `.env`, calls Gnani/Sarvam APIs
3. **Backend** - Processes transcription and returns results to frontend
4. **Frontend** - Displays results and detects keywords

```
User Interface (Browser)
       ↓
 /api/transcribe/gnani or /api/transcribe/sarvam
       ↓
Backend (reads .env file)
       ↓
Gnani.ai API / Sarvam.ai API
       ↓
Transcription Result
       ↓
User Interface (Results)
```

## 🛡️ Security Best Practices

✅ **What We Do:**
- API keys stored in `.env` on server only
- `.env` added to `.gitignore` (never committed to Git)
- Frontend never sees API keys
- Keys only sent to Gnani.ai / Sarvam.ai APIs
- No external servers involved

✅ **What You Should Do:**
- Never commit `.env` file to Git
- Never share your `.env` file
- Use strong, unique API keys
- Rotate keys periodically
- Monitor API usage for suspicious activity

## 🚀 Development Mode (Auto-Restart)

For development with automatic server restart on file changes:

```bash
npm run dev
```

Requires `nodemon` (installed with dev dependencies):
```bash
npm install --save-dev nodemon
```

## 🧪 Testing the Server

Check server health and configuration:

```bash
curl http://localhost:3000/api/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2026-05-25T...",
  "sarvamConfigured": true,
  "gnaniConfigured": true
}
```

## 📝 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port (default: 3000) | `3000` |
| `SARVAM_API_KEY` | Sarvam.ai subscription key | `saaras-xxxxx-xxxxx` |
| `GNANI_ACCESS_KEY` | Gnani.ai access key | `xxxxx-xxxxx` |
| `GNANI_TOKEN` | Gnani.ai token | `xxxxx-xxxxx` |

## 🔗 API Endpoints

### `POST /api/transcribe/sarvam`
Transcribe audio using Sarvam.ai

**Request:**
```
FormData:
  - audio: File (audio file)
  - language_code: String (e.g., "hi-IN", "mr-IN", "auto")
  - mode: String (e.g., "transcribe", "translate", "translit", "codemix")
```

**Response:**
```json
{
  "transcript": "transcribed text",
  "language_code": "hi-IN",
  "language_probability": 0.95,
  "api": "sarvam"
}
```

### `POST /api/transcribe/gnani`
Transcribe audio using Gnani.ai

**Request:**
```
FormData:
  - audio: File (audio file)
  - language_code: String (e.g., "hi-IN", "mr-IN")
```

**Response:**
```json
{
  "transcript": "transcribed text",
  "api": "gnani",
  "language_code": "hi-IN"
}
```

### `GET /api/health`
Check server health and API configuration

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-05-25T...",
  "sarvamConfigured": true,
  "gnaniConfigured": true
}
```

## ⚠️ Troubleshooting

### Server won't start
- Check if port 3000 is already in use
- Try: `npm start`
- Change port in `.env` if needed

### "Cannot connect to server" message
- Make sure server is running (`npm start`)
- Check .env file has valid API keys
- Check firewall isn't blocking port 3000

### API key errors
- Verify keys are correct in `.env`
- Make sure you copied full key (no spaces)
- Check key hasn't expired
- Try test connection in UI to validate

### "Transcription failed" error
- Check API key in `.env`
- Verify audio file is valid (WAV, MP3, etc.)
- For Sarvam, ensure duration < 30 seconds (REST API limit)
- Check API quota/limits haven't been exceeded

## 📚 Resources

- [Sarvam.ai Documentation](https://docs.sarvam.ai/)
- [Gnani.ai API](https://www.gnani.ai/api)
- [Express.js Documentation](https://expressjs.com/)
- [Environment Variables with dotenv](https://github.com/motdotla/dotenv)

## 📄 License

MIT License - Feel free to use and modify for your needs.

---

**Questions?** Check the console output for detailed error messages or verify API keys are correctly set in `.env`.
