# Space Weather Stella AI Chatbot - Setup Guide

## 🚀 Quick Start (No Node.js Required)

### Option 1: Direct Browser Access
1. Open `test-intro.html` in your browser to test the intro audio
2. Open `intro.html` in your browser to see the full intro experience
3. Open `index.html` in your browser to use the main app

**Note:** The AI chat feature requires a server to work properly.

### Option 2: Simple Python Server (Recommended)
If you have Python installed:

1. Open Command Prompt/PowerShell in the project directory
2. Run: `python -m http.server 8000`
3. Open your browser to: `http://localhost:8000`
4. Start with `test-intro.html` to test audio

### Option 3: Install Node.js for Full Features
1. Download Node.js from https://nodejs.org/
2. Install it
3. Open Command Prompt/PowerShell in the project directory
4. Run: `npm install`
5. Run: `node server.js`
6. Open your browser to: `http://localhost:3000`

## 🔧 Troubleshooting Audio Issues

### Common Audio Problems:
1. **Browser Autoplay Policy**: Modern browsers block autoplay
2. **File Format**: Ensure `intro.mp3` is a valid MP3 file
3. **File Path**: Make sure `intro.mp3` is in the same directory as `intro.html`

### Testing Steps:
1. Open `test-intro.html` first
2. Check browser console for error messages
3. Try clicking "Play Audio" button
4. If it works, try `intro.html`

### Browser Console Messages to Look For:
- ✅ "Audio: canplay" - Audio loaded successfully
- ❌ "Audio error:" - There's a problem with the file
- ⚠️ "Autoplay failed" - Normal browser behavior

## 🎯 Features Available

### Without Server:
- ✅ Intro page with audio
- ✅ Main educational content
- ✅ Videos and quizzes
- ✅ NASA image search (if NASA API is accessible)
- ❌ AI Chat (requires server)

### With Server:
- ✅ All features above
- ✅ AI Chat with Stella
- ✅ Enhanced NASA API integration

## 📁 File Structure
```
space_weather_stella/
├── intro.html          # Intro page with audio
├── index.html          # Main application
├── test-intro.html     # Audio testing page
├── intro.mp3          # Intro audio file
├── server.js          # Node.js server
├── js/
│   ├── app.js         # Main JavaScript
│   └── data.js        # Content data
└── videos/            # Educational videos
```

## 🎵 Audio File Requirements
- Format: MP3
- Location: Same directory as HTML files
- Name: `intro.mp3`
- Size: Should be reasonable (under 10MB recommended)

If you need to replace the audio file, make sure it's named `intro.mp3` and placed in the main directory.
