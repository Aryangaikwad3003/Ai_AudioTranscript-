const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Serve static files from current directory

// Configure multer for file uploads
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 25 * 1024 * 1024 // 25MB
    },
    fileFilter: (req, file, cb) => {
        const validMimes = ['audio/wav', 'audio/mpeg', 'audio/aac', 'audio/flac', 'audio/ogg', 'audio/mp4'];
        if (validMimes.some(mime => file.mimetype.startsWith(mime))) {
            cb(null, true);
        } else {
            cb(new Error('Invalid audio file type'));
        }
    }
});

// =====================================================
// API ENDPOINTS
// =====================================================

/**
 * POST /api/transcribe/sarvam
 * Transcribe audio using Sarvam.ai API
 */
app.post('/api/transcribe/sarvam', upload.single('audio'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No audio file provided' });
        }

        const { language_code = 'auto', mode = 'transcribe' } = req.body;
        const sarvamApiKey = process.env.SARVAM_API_KEY;

        if (!sarvamApiKey) {
            return res.status(500).json({ error: 'Sarvam API key not configured' });
        }

        // Prepare FormData for Sarvam API
        const formData = new FormData();
        const audioBlob = new Blob([req.file.buffer], { type: req.file.mimetype });
        formData.append('file', audioBlob, req.file.originalname);
        formData.append('model', 'saaras:v3');
        formData.append('language_code', language_code);
        formData.append('mode', mode);
        formData.append('with_timestamps', 'false');

        // Call Sarvam API
        const response = await fetch('https://api.sarvam.ai/speech-to-text', {
            method: 'POST',
            headers: {
                'api-subscription-key': sarvamApiKey
            },
            body: formData
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            return res.status(response.status).json({
                error: error.message || 'Sarvam transcription failed'
            });
        }

        const data = await response.json();
        res.json({
            transcript: data.transcript,
            language_code: data.language_code,
            language_probability: data.language_probability,
            api: 'sarvam'
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/**
 * POST /api/transcribe/gnani
 * Transcribe audio using Vachana.ai (Gnani) API
 * Endpoint: https://api.vachana.ai/stt/v3
 */
app.post('/api/transcribe/gnani', upload.single('audio'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No audio file provided' });
        }

        const { language_code } = req.body;
        const gnaniAccessKey = process.env.GNANI_ACCESS_KEY;

        if (!gnaniAccessKey) {
            return res.status(500).json({ error: 'Gnani API access key not configured in .env' });
        }

        // Note: File duration validation is performed on the frontend.
        // Node.js doesn't natively support browser APIs like Audio or URL.createObjectURL.
        
        console.log(`[Vachana] Starting transcription with language: ${language_code}`);
        console.log(`[Vachana] File size: ${req.file.size} bytes`);
        console.log(`[Vachana] API Key configured: ${gnaniAccessKey.substring(0, 10)}...`);

        // Prepare FormData for Vachana.ai API
        const formData = new FormData();
        const audioBlob = new Blob([req.file.buffer], { type: req.file.mimetype });
        formData.append('audio_file', audioBlob, req.file.originalname);
        formData.append('language_code', language_code || 'en-IN');

        try {
            console.log(`[Vachana] Sending request to https://api.vachana.ai/stt/v3`);
            
            const response = await fetch('https://api.vachana.ai/stt/v3', {
                method: 'POST',
                headers: {
                    'X-API-Key-ID': gnaniAccessKey
                },
                body: formData
            });

            console.log(`[Vachana] Response status: ${response.status}`);

            if (!response.ok) {
                const errorText = await response.text().catch(() => '');
                console.error(`[Vachana] API Error ${response.status}:`, errorText);
                return res.status(response.status).json({
                    error: `Vachana transcription failed: ${response.status}. ${errorText.substring(0, 200)}`
                });
            }

            const data = await response.json();
            
            if (!data.success) {
                console.error(`[Vachana] API returned success: false`);
                return res.status(400).json({
                    error: `Vachana API error: ${data.error || 'Unknown error'}`
                });
            }

            console.log(`[Vachana] Success! Transcript length: ${(data.transcript || '').length} chars`);
            
            res.json({
                transcript: data.transcript,
                api: 'gnani',
                language_code: language_code
            });

        } catch (fetchError) {
            console.error('[Vachana] Fetch error:', fetchError.message);
            return res.status(502).json({
                error: `Cannot connect to Vachana API: ${fetchError.message}`
            });
        }

    } catch (error) {
        console.error('[Vachana] Exception:', error.message, error.stack);
        res.status(500).json({ 
            error: `Vachana error: ${error.message}` 
        });
    }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        sarvamConfigured: !!process.env.SARVAM_API_KEY,
        gnaniConfigured: !!process.env.GNANI_ACCESS_KEY && !!process.env.GNANI_TOKEN
    });
});

/**
 * GET /
 * Serve the main HTML file
 */
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'compliance-monitor.html'));
});

// =====================================================
// ERROR HANDLING
// =====================================================

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: err.message || 'Internal server error'
    });
});

// =====================================================
// START SERVER
// =====================================================

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════╗
║  Sales Call Compliance Monitor - Backend Server   ║
╚════════════════════════════════════════════════════╝

✅ Server running on http://localhost:${PORT}
📁 Open: http://localhost:${PORT}

📋 API Endpoints:
  - POST /api/transcribe/sarvam  (Sarvam.ai transcription)
  - POST /api/transcribe/gnani    (Gnani.ai transcription)
  - GET  /api/health             (Health check)

🔐 Configuration Status:
  ${process.env.SARVAM_API_KEY ? '✅' : '❌'} Sarvam.ai API Key
  ${process.env.GNANI_ACCESS_KEY ? '✅' : '❌'} Gnani.ai Access Key
  ${process.env.GNANI_TOKEN ? '✅' : '❌'} Gnani.ai Token

⚠️  Press CTRL+C to stop the server
    `);
});
