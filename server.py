#!/usr/bin/env python3
"""
Simple Python server for Space Weather Stella AI Chatbot
Alternative to Node.js server - works without Node.js installation

Usage:
1. Make sure Python is installed
2. Run: python server.py
3. Open browser to: http://localhost:8000
"""

import http.server
import socketserver
import json
import urllib.parse
import urllib.request
from urllib.error import URLError

PORT = 8000

class ChatHandler(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        """Handle GET requests - serve static files"""
        if self.path == '/':
            self.path = '/index.html'
        
        try:
            # Try to serve the requested file
            with open('.' + self.path, 'rb') as f:
                content = f.read()
            
            # Set appropriate content type
            if self.path.endswith('.html'):
                self.send_response(200)
                self.send_header('Content-type', 'text/html')
            elif self.path.endswith('.js'):
                self.send_response(200)
                self.send_header('Content-type', 'application/javascript')
            elif self.path.endswith('.css'):
                self.send_response(200)
                self.send_header('Content-type', 'text/css')
            elif self.path.endswith('.mp3'):
                self.send_response(200)
                self.send_header('Content-type', 'audio/mpeg')
            elif self.path.endswith('.mp4'):
                self.send_response(200)
                self.send_header('Content-type', 'video/mp4')
            elif self.path.endswith('.png'):
                self.send_response(200)
                self.send_header('Content-type', 'image/png')
            else:
                self.send_response(200)
                self.send_header('Content-type', 'application/octet-stream')
            
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(content)
            
        except FileNotFoundError:
            self.send_error(404, "File not found")
        except Exception as e:
            self.send_error(500, f"Server error: {str(e)}")
    
    def do_POST(self):
        """Handle POST requests - AI chat API"""
        if self.path == '/api/chat':
            try:
                # Get the request data
                content_length = int(self.headers['Content-Length'])
                post_data = self.rfile.read(content_length)
                data = json.loads(post_data.decode('utf-8'))
                
                message = data.get('message', '')
                response = self.generate_ai_response(message)
                
                # Send response
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                
                response_data = {'response': response}
                self.wfile.write(json.dumps(response_data).encode('utf-8'))
                
            except Exception as e:
                self.send_error(500, f"Chat API error: {str(e)}")
        else:
            self.send_error(404, "API endpoint not found")
    
    def generate_ai_response(self, user_message):
        """Generate AI response using the same logic as the Node.js server"""
        message = user_message.lower()
        
        # Space weather content responses
        if 'solar wind' in message:
            return "The solar wind is a continuous stream of charged particles (plasma) flowing from the Sun! 🌟 It travels at speeds of 300-800 km/s and shapes the space around planets. When it interacts with Earth's magnetosphere, it can create beautiful auroras and slightly affect satellite orbits. The solar wind is like the Sun's 'breath' - constantly flowing outward into space! Want to learn more? Check out the Solar Wind section in the main menu!"
        
        if 'aurora' in message or 'northern lights' in message:
            return "Auroras are absolutely magical! 🌠 They're created when energetic particles from the Sun collide with Earth's upper atmosphere, exciting atoms that then emit beautiful light. You can see them near the poles, typically 80-500 km above Earth. The colors depend on which gas is being excited - oxygen gives us green and red, while nitrogen produces blue and purple. It's like nature's own light show! Explore the Auroras section for more details!"
        
        if 'solar flare' in message or 'solar flares' in message:
            return "Solar flares are sudden, intense bursts of energy from the Sun! 💥 They release X-rays and UV light that travel at the speed of light to Earth. When they hit our atmosphere, they can cause radio blackouts and increase ionization. Think of them as the Sun's way of releasing built-up magnetic energy - like a cosmic sneeze, but much more powerful! Check out the Solar Flares section to learn more!"
        
        if 'cme' in message or 'coronal mass ejection' in message:
            return "Coronal Mass Ejections (CMEs) are huge clouds of solar plasma and magnetic field launched into space! 🌌 They're like massive solar storms that can take 15-18 hours to reach Earth. When they hit our magnetosphere, they can create strong geomagnetic storms and beautiful auroras. It's like the Sun is throwing a giant magnetic bubble at us! Visit the CME section for more information!"
        
        if 'radiation belt' in message or 'van allen' in message:
            return "The Van Allen radiation belts are rings of energetic electrons and protons trapped by Earth's magnetic field! 🛰️ They can be dangerous for satellites and astronauts because the high-energy particles can damage electronics over time. It's like Earth has invisible protective rings that can also be hazardous - a cosmic double-edged sword! Learn more in the Radiation Belts section!"
        
        if 'space weather' in message:
            return "Space weather is all about the conditions in space that can affect Earth and our technology! 🌌 It includes solar wind, solar flares, CMEs, and radiation belts. Just like Earth weather affects our daily lives, space weather can impact satellites, power grids, and communications. It's like having weather in space that we need to monitor and understand! Explore all the different phenomena in the main menu!"
        
        if 'sun' in message or 'solar' in message:
            return "The Sun is our star and the source of all space weather! ☀️ It's constantly sending out solar wind, and sometimes it has 'storms' like solar flares and CMEs. The Sun's activity follows an 11-year cycle, with periods of high and low activity. It's like our cosmic neighbor that's always changing and affecting everything around it! Check out the different solar phenomena in the menu!"
        
        if 'quiz' in message or 'test' in message or 'question' in message:
            return "Great idea! 🌟 I love that you want to test your space weather knowledge! You can take the interactive quiz by clicking on 'Quiz & Ask Me Anything' in the main menu. It has questions about solar flares, auroras, radiation belts, and more. It's a fun way to see how much you've learned!"
        
        if 'nasa' in message or 'images' in message or 'photos' in message:
            return "NASA has amazing space images! 🚀 You can search NASA's image database by clicking on 'Ask NASA' in the main menu. It's perfect for finding photos of auroras, solar phenomena, and other space weather events. The images are incredible and help visualize what we're learning about!"
        
        if 'hello' in message or 'hi' in message or 'hey' in message:
            return "Hello there! 🌟 I'm Stella, your AI space weather companion! I love talking about all things space - from solar winds to auroras to the mysteries of our solar system. What space topic interests you most?"
        
        if 'help' in message or 'what can you do' in message:
            return "I can help you learn about space weather phenomena like solar winds, auroras, solar flares, CMEs, and radiation belts! 🌟 I can also explain how these affect Earth and our technology. Just ask me anything about space, astronomy, or space weather - I'm here to make learning about space fun and engaging!"
        
        # Default responses for other questions
        responses = [
            "That's a great question about space! 🌟 While I specialize in space weather, I'd love to help you explore the cosmos. Could you tell me more about what specific aspect of space interests you?",
            "Space is full of amazing phenomena! 🌌 I'm particularly excited about space weather and how it affects our planet. What would you like to know about solar activity or space weather?",
            "I love your curiosity about space! ⭐ As your space weather AI, I can help explain solar winds, auroras, solar flares, and more. What space topic would you like to explore together?",
            "That's fascinating! 🌠 Space is such an incredible subject. I'd be happy to help you understand space weather phenomena and how they work. What specific space question can I help answer?",
            "Great question! 🚀 I'm here to help you learn about space weather and astronomy. What specific space phenomenon would you like to know more about?",
            "I'm excited to help you explore space! 🌟 What aspect of space weather or astronomy interests you most? I can explain solar winds, auroras, solar flares, and much more!"
        ]
        
        import random
        return random.choice(responses)
    
    def log_message(self, format, *args):
        """Custom log format"""
        print(f"[{self.address_string()}] {format % args}")

if __name__ == "__main__":
    print(f"🚀 Starting Space Weather Stella AI Server on port {PORT}")
    print(f"📡 Server will be available at: http://localhost:{PORT}")
    print("🌟 Features:")
    print("   ✅ AI Chat with Stella")
    print("   ✅ Space Weather Education")
    print("   ✅ NASA Image Search")
    print("   ✅ Interactive Quizzes")
    print("\n💡 To stop the server, press Ctrl+C")
    print("-" * 50)
    
    try:
        with socketserver.TCPServer(("", PORT), ChatHandler) as httpd:
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Server error: {e}")
        print("💡 Make sure port 8000 is not already in use")
