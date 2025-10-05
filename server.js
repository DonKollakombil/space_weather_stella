/* server.js - simple proxy for NASA APIs
   Usage: set NASA_API_KEY in a .env file, then run `node server.js`
*/
require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const NASA_KEY = process.env.NASA_API_KEY || 'DEMO_KEY';

app.get('/api/apod', async (req, res) => {
  try {
    const date = req.query.date ? `&date=${encodeURIComponent(req.query.date)}` : '';
    const url = `https://api.nasa.gov/planetary/apod?api_key=${encodeURIComponent(NASA_KEY)}${date}`;
    const r = await fetch(url);
    const json = await r.json();
    res.json(json);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Proxy failed' });
  }
});

// Images search proxy
app.get('/api/images', async (req, res) => {
  try {
    const q = req.query.q || '';
    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image`;
    const r = await fetch(url);
    const json = await r.json();
    res.json(json);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Proxy failed' });
  }
});

// AI Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // For now, we'll create a simple AI response system using the existing content
    // In a real implementation, you would integrate with OpenAI, Anthropic, or another AI service
    const response = generateAIResponse(message);
    
    res.json({ response });
  } catch (err) {
    console.error('Chat API error:', err);
    res.status(500).json({ error: 'Chat service failed' });
  }
});

// Simple AI response generator using existing content
function generateAIResponse(userMessage) {
  const message = userMessage.toLowerCase();
  
  // Space weather content responses
  if (message.includes('solar wind')) {
    return "The solar wind is a continuous stream of charged particles (plasma) flowing from the Sun! 🌟 It travels at speeds of 300-800 km/s and shapes the space around planets. When it interacts with Earth's magnetosphere, it can create beautiful auroras and slightly affect satellite orbits. The solar wind is like the Sun's 'breath' - constantly flowing outward into space! Want to learn more? Check out the Solar Wind section in the main menu!";
  }
  
  if (message.includes('aurora') || message.includes('northern lights')) {
    return "Auroras are absolutely magical! 🌠 They're created when energetic particles from the Sun collide with Earth's upper atmosphere, exciting atoms that then emit beautiful light. You can see them near the poles, typically 80-500 km above Earth. The colors depend on which gas is being excited - oxygen gives us green and red, while nitrogen produces blue and purple. It's like nature's own light show! Explore the Auroras section for more details!";
  }
  
  if (message.includes('solar flare') || message.includes('solar flares')) {
    return "Solar flares are sudden, intense bursts of energy from the Sun! 💥 They release X-rays and UV light that travel at the speed of light to Earth. When they hit our atmosphere, they can cause radio blackouts and increase ionization. Think of them as the Sun's way of releasing built-up magnetic energy - like a cosmic sneeze, but much more powerful! Check out the Solar Flares section to learn more!";
  }
  
  if (message.includes('cme') || message.includes('coronal mass ejection')) {
    return "Coronal Mass Ejections (CMEs) are huge clouds of solar plasma and magnetic field launched into space! 🌌 They're like massive solar storms that can take 15-18 hours to reach Earth. When they hit our magnetosphere, they can create strong geomagnetic storms and beautiful auroras. It's like the Sun is throwing a giant magnetic bubble at us! Visit the CME section for more information!";
  }
  
  if (message.includes('radiation belt') || message.includes('van allen')) {
    return "The Van Allen radiation belts are rings of energetic electrons and protons trapped by Earth's magnetic field! 🛰️ They can be dangerous for satellites and astronauts because the high-energy particles can damage electronics over time. It's like Earth has invisible protective rings that can also be hazardous - a cosmic double-edged sword! Learn more in the Radiation Belts section!";
  }
  
  if (message.includes('space weather')) {
    return "Space weather is all about the conditions in space that can affect Earth and our technology! 🌌 It includes solar wind, solar flares, CMEs, and radiation belts. Just like Earth weather affects our daily lives, space weather can impact satellites, power grids, and communications. It's like having weather in space that we need to monitor and understand! Explore all the different phenomena in the main menu!";
  }
  
  if (message.includes('sun') || message.includes('solar')) {
    return "The Sun is our star and the source of all space weather! ☀️ It's constantly sending out solar wind, and sometimes it has 'storms' like solar flares and CMEs. The Sun's activity follows an 11-year cycle, with periods of high and low activity. It's like our cosmic neighbor that's always changing and affecting everything around it! Check out the different solar phenomena in the menu!";
  }
  
  if (message.includes('quiz') || message.includes('test') || message.includes('question')) {
    return "Great idea! 🌟 I love that you want to test your space weather knowledge! You can take the interactive quiz by clicking on 'Quiz & Ask Me Anything' in the main menu. It has questions about solar flares, auroras, radiation belts, and more. It's a fun way to see how much you've learned!";
  }
  
  if (message.includes('nasa') || message.includes('images') || message.includes('photos')) {
    return "NASA has amazing space images! 🚀 You can search NASA's image database by clicking on 'Ask NASA' in the main menu. It's perfect for finding photos of auroras, solar phenomena, and other space weather events. The images are incredible and help visualize what we're learning about!";
  }
  
  if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
    return "Hello there! 🌟 I'm Stella, your AI space weather companion! I love talking about all things space - from solar winds to auroras to the mysteries of our solar system. What space topic interests you most?";
  }
  
  if (message.includes('help') || message.includes('what can you do')) {
    return "I can help you learn about space weather phenomena like solar winds, auroras, solar flares, CMEs, and radiation belts! 🌟 I can also explain how these affect Earth and our technology. Just ask me anything about space, astronomy, or space weather - I'm here to make learning about space fun and engaging!";
  }
  
  // Default response for other questions
  const responses = [
    "That's a great question about space! 🌟 While I specialize in space weather, I'd love to help you explore the cosmos. Could you tell me more about what specific aspect of space interests you?",
    "Space is full of amazing phenomena! 🌌 I'm particularly excited about space weather and how it affects our planet. What would you like to know about solar activity or space weather?",
    "I love your curiosity about space! ⭐ As your space weather AI, I can help explain solar winds, auroras, solar flares, and more. What space topic would you like to explore together?",
    "That's fascinating! 🌠 Space is such an incredible subject. I'd be happy to help you understand space weather phenomena and how they work. What specific space question can I help answer?"
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}

app.listen(PORT, () => {
  console.log(`NASA proxy running on http://localhost:${PORT}`);
});
