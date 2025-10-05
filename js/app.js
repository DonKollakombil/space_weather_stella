
/* app.js - UI interactions */
document.addEventListener('DOMContentLoaded', ()=>{
  // Bind only the top-level menu buttons (avoid binding action buttons like Ask/Search)
  const buttons = document.querySelectorAll('.menu .menu-btn');
  const card = document.getElementById('card');
  const quizCard = document.getElementById('quiz-card');
  const titleEl = document.getElementById('card-title');
  const introEl = document.getElementById('intro');
  const videoSrc = document.getElementById('video-src');
  const storyVideo = document.getElementById('story-video');
  const videoNote = document.querySelector('.video-note');
  const nasaFact = document.getElementById('nasa-fact');
  const impactList = document.getElementById('impact-list');
  const funQuestion = document.getElementById('fun-question');
  const anotherBtn = document.getElementById('another-btn');
  const homeBtn = document.getElementById('home-btn');
  const kidAnswer = document.getElementById('kid-answer');
  const submitAnswer = document.getElementById('submit-answer');
  const feedback = document.getElementById('answer-feedback');
  const quizQuestion = document.getElementById('quiz-question');
  const quizOptions = document.getElementById('quiz-options');
  const quizFeedback = document.getElementById('quiz-feedback');
  const quizPrev = document.getElementById('quiz-prev');
  const quizNext = document.getElementById('quiz-next');
  const quizBack = document.getElementById('quiz-back');
  let currentQuizIndex = 0;
  const askCard = document.getElementById('ask-card');
  const askInput = document.getElementById('ask-input');
  const askSubmit = document.getElementById('ask-submit');
  const askBack = document.getElementById('ask-back');
  const askResults = document.getElementById('ask-results');
  const askStatus = document.getElementById('ask-status');
  const chatCard = document.getElementById('chat-card');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatBack = document.getElementById('chat-back');
  const chatMessages = document.getElementById('chat-messages');
  const chatStatus = document.getElementById('chat-status');
  
  // Voice synthesis settings
  let voiceEnabled = true;
  let speechSynthesis = window.speechSynthesis;
  let currentUtterance = null;

  function showContent(key){
    if(key==='quiz'){
      quizCard.classList.remove('hidden');
      card.classList.add('hidden');
      // Start at the first quiz question and render
      currentQuizIndex = 0;
      renderQuizQuestion();
      return;
    }

    if (key === 'ask') {
      // Show ask UI instead of the phenomenon card
      quizCard.classList.add('hidden');
      card.classList.add('hidden');
      if (askCard) {
        askCard.classList.remove('hidden');
        if (askResults) askResults.innerHTML = '';
        if (askStatus) askStatus.textContent = '';
        if (askInput && typeof askInput.focus === 'function') askInput.focus();
      }
      return;
    }

    if (key === 'chat') {
      // Show chat UI instead of the phenomenon card
      quizCard.classList.add('hidden');
      card.classList.add('hidden');
      if (askCard) askCard.classList.add('hidden');
      if (chatCard) {
        chatCard.classList.remove('hidden');
        if (chatStatus) chatStatus.textContent = '';
        if (chatInput && typeof chatInput.focus === 'function') chatInput.focus();
        // Initialize chat with welcome message if empty
        if (chatMessages && chatMessages.children.length === 0) {
          addChatMessage('assistant', 'Hello! I\'m Stella, your AI space weather companion! 🌟 I can help you learn about solar winds, auroras, solar flares, and all things space weather. What would you like to know?');
        }
      }
      return;
    }

  quizCard.classList.add('hidden');
  // hide ask card when showing phenomenon content
  if (askCard) askCard.classList.add('hidden');
  card.classList.remove('hidden');
    const c = CONTENT[key];
    titleEl.textContent = c.title;
    introEl.textContent = c.intro;
    // Smooth-scroll the video into view and focus it so users land on the media
    // Use a short timeout to allow layout updates (card becoming visible) before scrolling.
    setTimeout(() => {
      if (storyVideo && typeof storyVideo.scrollIntoView === 'function') {
        try {
          storyVideo.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Try to focus the video so keyboard users can operate playback immediately
          if (typeof storyVideo.focus === 'function') storyVideo.focus();
        } catch (e) {
          // ignore scroll/focus errors
          console.warn('Scroll to video failed:', e);
        }
      }
    }, 60);
    // Update the <source> element and the video element src, then load.
    if (videoSrc) videoSrc.src = c.video;
    if (storyVideo) {
      // Set both the <source> and the video src to be robust across browsers
      try { storyVideo.pause(); storyVideo.currentTime = 0; } catch (e) {}
      storyVideo.src = c.video;
      // Reset the note text to the default guidance
      if (videoNote) videoNote.textContent = '(Replace the placeholder MP4 in /videos with your 30–45s animation.)';

      // Attach an error handler once to show a helpful message if loading fails
      if (!storyVideo._hasErrorHandler) {
        storyVideo.addEventListener('error', (ev) => {
          console.error('Video element error event:', ev);
          if (videoNote) videoNote.textContent = 'Failed to load video. Check the file name in /videos and ensure the MP4 uses a compatible codec (H.264).';
        });
        storyVideo._hasErrorHandler = true;
      }

      // Attach lightweight diagnostics listeners once so we can see helpful events
      if (!storyVideo._hasDiagnostics) {
        ['loadedmetadata','canplay','canplaythrough','stalled','suspend','abort','waiting','playing','play','pause'].forEach(evt => {
          storyVideo.addEventListener(evt, (e) => {
            console.log(`video event: ${evt}`, e, 'networkState', storyVideo.networkState, 'readyState', storyVideo.readyState);
            if (videoNote) {
              videoNote.textContent = `Video status: ${evt} (networkState=${storyVideo.networkState}, readyState=${storyVideo.readyState})`;
              // clear the short status after 2.5s so it doesn't permanently replace the note
              setTimeout(() => {
                if (videoNote && videoNote.textContent && videoNote.textContent.startsWith('Video status:')) videoNote.textContent = '';
              }, 2500);
            }
          });
        });
        storyVideo._hasDiagnostics = true;
      }

      storyVideo.load();
      // Attempt to play; since this runs on a user click it should be allowed,
      // but catch and show a user-facing message if it's blocked or fails.
      storyVideo.play().then(() => {
        if (videoNote) videoNote.textContent = '';
      }).catch(err => {
        console.warn('Video play prevented or failed:', err);
        if (videoNote) videoNote.textContent = 'Playback blocked or failed — use the play button in the video controls to start it, or check the browser console for errors.';
      });

      // Extra debugging when the CME item is requested
      if (key === 'cme') {
        console.log('CME video requested; src=', c.video, 'storyVideo.src=', storyVideo.src);
        if (videoNote) videoNote.textContent = 'Checking CME video... watch the console for detailed events.';
        // Log browser/OS info to help diagnose codec support
        try {
          console.log('Navigator userAgent:', navigator.userAgent);
        } catch (e) {}

        // Probe canPlayType for common MP4 codec combos
        try {
          const probes = [
            'video/mp4; codecs="avc1.42E01E, mp4a.40.2"', // baseline H.264 + AAC
            'video/mp4; codecs="avc1.640028, mp4a.40.2"', // H.264 High
            'video/mp4; codecs="hev1"', // HEVC
            'video/webm; codecs="vp9"'
          ];
          probes.forEach(p => console.log('canPlayType(', p, ') =>', storyVideo.canPlayType(p)));
        } catch (e) {
          console.warn('canPlayType probe failed', e);
        }
      }
    }
    nasaFact.textContent = c.nasa_fact;
    impactList.innerHTML = '';
    c.impact.forEach(it=>{
      const li = document.createElement('li'); li.textContent = it; impactList.appendChild(li);
    });
    funQuestion.textContent = c.fun;
    feedback.textContent = '';
    kidAnswer.value = '';
  }

  // Ask NASA flow
  if (askSubmit) {
    askSubmit.addEventListener('click', async (ev) => {
      // Prevent other click handlers (some buttons share the .menu-btn class)
      if (ev && ev.preventDefault) ev.preventDefault();
      if (ev && ev.stopImmediatePropagation) ev.stopImmediatePropagation();
      if (ev && ev.stopPropagation) ev.stopPropagation();
      
      const q = (askInput && askInput.value || '').trim();
      if (!q) { if (askStatus) askStatus.textContent = 'Please enter a short query.'; return; }
      askStatus.textContent = 'Searching NASA...';
      askResults.innerHTML = '';
      try {
        // NASA Images API search (public, no API key required for simple queries)
        // Try local proxy first (recommended). Fallback to public API if proxy not running.
        let res;
        try {
          res = await fetch(`/api/images?q=${encodeURIComponent(q)}`);
          if (!res.ok) throw new Error('Proxy returned ' + res.status);
        } catch (proxyErr) {
          console.warn('Proxy unavailable or failed, falling back to public NASA API', proxyErr);
          const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image`;
          res = await fetch(url);
        }
        if (!res.ok) throw new Error('Network response not ok: ' + res.status);
        const data = await res.json();
        const items = (data.collection && data.collection.items) || [];
        if (!items.length) { askStatus.textContent = 'No results found.'; return; }
        askStatus.textContent = '';
        items.slice(0,6).forEach(item => {
          const dataObj = item.data && item.data[0];
          const links = item.links || [];
          const thumb = links.find(l=>l.render==='image') || links[0];
          const container = document.createElement('div');
          container.style.display = 'flex';
          container.style.gap = '0.75rem';
          container.style.marginBottom = '0.75rem';
          const img = document.createElement('img');
          img.src = thumb ? thumb.href : '';
          img.alt = (dataObj && dataObj.title) || 'NASA image';
          img.style.width = '120px';
          img.style.height = 'auto';
          img.style.borderRadius = '8px';
          img.style.objectFit = 'cover';
          const meta = document.createElement('div');
          const title = document.createElement('div'); title.textContent = dataObj && dataObj.title; title.style.fontWeight = '600';
          const desc = document.createElement('div'); desc.textContent = (dataObj && dataObj.description) ? (dataObj.description.substring(0,240) + (dataObj.description.length>240?'…':'')) : '';
          const credit = document.createElement('div'); credit.textContent = dataObj && dataObj.photographer || dataObj && dataObj.center || '';
          credit.style.fontSize = '0.85rem'; credit.style.color = '#a8b2d1';
          meta.appendChild(title); meta.appendChild(desc); meta.appendChild(credit);
          container.appendChild(img); container.appendChild(meta);
          askResults.appendChild(container);
        });
      } catch (e) {
        console.error('NASA search failed', e);
        askStatus.textContent = 'Search failed — check console or try again later.';
      }
    });
  }

  // Support pressing Enter in the ask input to trigger search without bubbling
  if (askInput) {
    askInput.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        ev.stopPropagation();
        if (askSubmit) askSubmit.click();
      }
    });
  }

  if (askBack) askBack.addEventListener('click', ()=>{ askCard.classList.add('hidden'); });

  // Voice synthesis functions
  function speakText(text) {
    if (!voiceEnabled || !speechSynthesis) return;
    
    // Stop any current speech
    if (currentUtterance) {
      speechSynthesis.cancel();
    }
    
    // Create new utterance
    currentUtterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice settings for softer, more female voice
    currentUtterance.rate = 0.85; // Slower for softer delivery
    currentUtterance.pitch = 1.2; // Higher pitch for more feminine tone
    currentUtterance.volume = 0.75; // Softer volume level
    
    // Enhanced female voice selection with priority order
    const voices = speechSynthesis.getVoices();
    const femaleVoices = [
      // High priority - known soft female voices
      voices.find(voice => voice.name.includes('Samantha')), // macOS
      voices.find(voice => voice.name.includes('Karen')), // macOS
      voices.find(voice => voice.name.includes('Susan')), // macOS
      voices.find(voice => voice.name.includes('Victoria')), // macOS
      voices.find(voice => voice.name.includes('Zira')), // Windows
      voices.find(voice => voice.name.includes('Hazel')), // Windows
      voices.find(voice => voice.name.includes('Susan')), // Windows
      voices.find(voice => voice.name.includes('Female')), // Generic
      voices.find(voice => voice.name.includes('Woman')), // Generic
      voices.find(voice => voice.name.includes('Girl')), // Generic
      // Fallback - any voice with female indicators
      voices.find(voice => 
        voice.name.toLowerCase().includes('female') ||
        voice.name.toLowerCase().includes('woman') ||
        voice.name.toLowerCase().includes('girl') ||
        voice.name.toLowerCase().includes('samantha') ||
        voice.name.toLowerCase().includes('karen') ||
        voice.name.toLowerCase().includes('susan') ||
        voice.name.toLowerCase().includes('victoria') ||
        voice.name.toLowerCase().includes('zira') ||
        voice.name.toLowerCase().includes('hazel')
      )
    ].filter(Boolean); // Remove undefined entries
    
    // Use the first available female voice
    if (femaleVoices.length > 0) {
      currentUtterance.voice = femaleVoices[0];
      console.log(`Using female voice: ${femaleVoices[0].name}`);
    } else {
      console.log('No female voice found, using default voice');
    }
    
    // Event handlers
    currentUtterance.onstart = () => {
      console.log('Stella is speaking...');
      if (chatStatus) chatStatus.textContent = '🔊 Stella is speaking...';
    };
    
    currentUtterance.onend = () => {
      console.log('Stella finished speaking');
      if (chatStatus) chatStatus.textContent = '';
      currentUtterance = null;
    };
    
    currentUtterance.onerror = (event) => {
      console.warn('Speech synthesis error:', event.error);
      if (chatStatus) chatStatus.textContent = 'Voice unavailable';
    };
    
    // Start speaking
    speechSynthesis.speak(currentUtterance);
  }
  
  function stopSpeaking() {
    if (speechSynthesis && speechSynthesis.speaking) {
      speechSynthesis.cancel();
      if (chatStatus) chatStatus.textContent = '';
    }
  }
  
  function toggleVoice() {
    voiceEnabled = !voiceEnabled;
    if (!voiceEnabled) {
      stopSpeaking();
    }
    
    // Update voice button
    const voiceBtn = document.getElementById('voice-toggle');
    if (voiceBtn) {
      voiceBtn.textContent = voiceEnabled ? '🔊 Voice On' : '🔇 Voice Off';
      voiceBtn.style.background = voiceEnabled ? 
        'linear-gradient(135deg, #4facfe, #00f2fe)' : 
        'rgba(79, 172, 254, 0.3)';
    }
    
    console.log('Voice', voiceEnabled ? 'enabled' : 'disabled');
  }

  // Chat functionality
  function addChatMessage(sender, content) {
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    
    const headerDiv = document.createElement('div');
    headerDiv.className = 'message-header';
    headerDiv.textContent = sender === 'user' ? 'You' : 'Stella AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(headerDiv);
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Speak assistant messages
    if (sender === 'assistant' && voiceEnabled) {
      // Clean text for speech (remove emojis and special characters)
      const cleanText = content.replace(/[🌟🌠💥🌌🛰️☀️🚀⭐🌟]/g, '').trim();
      if (cleanText) {
        setTimeout(() => speakText(cleanText), 500); // Small delay for better UX
      }
    }
  }

  function showTypingIndicator() {
    if (!chatMessages) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message assistant';
    typingDiv.id = 'typing-indicator';
    
    const headerDiv = document.createElement('div');
    headerDiv.className = 'message-header';
    headerDiv.textContent = 'Stella AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'chat-typing';
    contentDiv.innerHTML = 'Thinking <div class="typing-dots"><span></span><span></span><span></span></div>';
    
    typingDiv.appendChild(headerDiv);
    typingDiv.appendChild(contentDiv);
    chatMessages.appendChild(typingDiv);
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
      typingIndicator.remove();
    }
  }

  async function sendChatMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    addChatMessage('user', message);
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Disable send button
    if (chatSend) chatSend.disabled = true;
    if (chatStatus) chatStatus.textContent = 'Stella is thinking...';
    
    try {
      // Try server first
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: message })
      });
      
      if (!response.ok) throw new Error('Server not available');
      
      const data = await response.json();
      
      // Hide typing indicator
      hideTypingIndicator();
      
      // Add AI response
      addChatMessage('assistant', data.response);
      
    } catch (error) {
      console.log('Server unavailable, using client-side AI:', error);
      hideTypingIndicator();
      
      // Use client-side AI as fallback
      const response = generateClientSideResponse(message);
      
      // Simulate typing delay
      setTimeout(() => {
        addChatMessage('assistant', response);
        if (chatSend) chatSend.disabled = false;
        if (chatStatus) chatStatus.textContent = '';
      }, 1000 + Math.random() * 1000);
    }
  }

  // Chat event listeners
  if (chatSend) {
    chatSend.addEventListener('click', sendChatMessage);
  }

  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendChatMessage();
      }
    });
  }

  if (chatBack) {
    chatBack.addEventListener('click', () => {
      chatCard.classList.add('hidden');
      // Stop speaking when leaving chat
      stopSpeaking();
    });
  }
  
  // Make voice functions globally accessible
  window.toggleVoice = toggleVoice;
  window.stopSpeaking = stopSpeaking;
  
  // Keyboard shortcuts for voice control
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + V to toggle voice
    if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
      e.preventDefault();
      toggleVoice();
    }
    // Escape to stop speaking
    if (e.key === 'Escape' && speechSynthesis && speechSynthesis.speaking) {
      e.preventDefault();
      stopSpeaking();
    }
  });
  
  // Initialize voice settings when page loads
  document.addEventListener('DOMContentLoaded', () => {
    // Wait for voices to load
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = () => {
        console.log('Voices loaded:', speechSynthesis.getVoices().length);
      };
    }
    
    // Check if speech synthesis is supported
    if (!speechSynthesis) {
      console.warn('Speech synthesis not supported in this browser');
      const voiceBtn = document.getElementById('voice-toggle');
      if (voiceBtn) {
        voiceBtn.textContent = '🔇 Voice Unavailable';
        voiceBtn.disabled = true;
        voiceBtn.style.opacity = '0.5';
      }
    }
  });

  // Client-side AI response generator (fallback when server is unavailable)
  function generateClientSideResponse(userMessage) {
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
    
    if (message.includes('server') || message.includes('connection') || message.includes('error')) {
      return "I'm working in offline mode right now! 🌟 While I can't connect to my full AI server, I can still help you learn about space weather using my built-in knowledge. Ask me about solar winds, auroras, solar flares, or any space topic - I'm here to help!";
    }
    
    // Default responses for other questions
    const responses = [
      "That's a great question about space! 🌟 While I specialize in space weather, I'd love to help you explore the cosmos. Could you tell me more about what specific aspect of space interests you?",
      "Space is full of amazing phenomena! 🌌 I'm particularly excited about space weather and how it affects our planet. What would you like to know about solar activity or space weather?",
      "I love your curiosity about space! ⭐ As your space weather AI, I can help explain solar winds, auroras, solar flares, and more. What space topic would you like to explore together?",
      "That's fascinating! 🌠 Space is such an incredible subject. I'd be happy to help you understand space weather phenomena and how they work. What specific space question can I help answer?",
      "Great question! 🚀 I'm here to help you learn about space weather and astronomy. What specific space phenomenon would you like to know more about?",
      "I'm excited to help you explore space! 🌟 What aspect of space weather or astronomy interests you most? I can explain solar winds, auroras, solar flares, and much more!"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  }

  buttons.forEach(b=> b.addEventListener('click', ()=> showContent(b.dataset.key)));
  anotherBtn.addEventListener('click', ()=>{ document.querySelector('.menu').scrollIntoView({behavior:'smooth'}); card.classList.add('hidden'); });
  homeBtn.addEventListener('click', ()=>{ card.classList.add('hidden'); quizCard.classList.add('hidden'); if (chatCard) chatCard.classList.add('hidden'); });
  submitAnswer.addEventListener('click', ()=>{
    const text = kidAnswer.value.trim();
    if(!text){ feedback.textContent = "Nice try — tell Stella your idea!"; return; }
    feedback.textContent = "Great answer — Stella loves that idea! 🌟";
  });
  quizBack.addEventListener('click', ()=>{ quizCard.classList.add('hidden'); });

  // Quiz render and navigation helpers
  function renderQuizQuestion(){
    const quizData = Array.isArray(CONTENT.quiz) ? CONTENT.quiz : [CONTENT.quiz];
    const q = quizData[currentQuizIndex];
    quizQuestion.textContent = q.question;
    quizOptions.innerHTML = '';
    quizFeedback.textContent = '';
    q.options.forEach((opt,i)=>{
      const b = document.createElement('button');
      b.textContent = opt;
      b.className = 'menu-btn';
      b.addEventListener('click', ()=>{
        if(i===q.answer){ quizFeedback.textContent = "Correct! " + q.explain; }
        else quizFeedback.textContent = "Not quite — " + q.explain;
      });
      quizOptions.appendChild(b);
    });
    if (quizPrev) quizPrev.disabled = currentQuizIndex === 0;
    if (quizNext) quizNext.disabled = currentQuizIndex >= quizData.length - 1;
  }

  if (quizPrev) quizPrev.addEventListener('click', ()=>{ currentQuizIndex = Math.max(0, currentQuizIndex - 1); renderQuizQuestion(); });
  if (quizNext) quizNext.addEventListener('click', ()=>{ const quizData = Array.isArray(CONTENT.quiz) ? CONTENT.quiz : [CONTENT.quiz]; currentQuizIndex = Math.min(quizData.length - 1, currentQuizIndex + 1); renderQuizQuestion(); });
});
