// Theme Management
const toggleDarkMode = document.getElementById('toggle-dark-mode');
if (toggleDarkMode) {
    toggleDarkMode.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        toggleDarkMode.innerHTML = isDark ? '<i class="fas fa-sun"></i> Theme' : '<i class="fas fa-moon"></i> Theme';
    });
}

// Load Theme
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (toggleDarkMode) toggleDarkMode.innerHTML = '<i class="fas fa-sun"></i> Theme';
    }
});

// Voice Assistant (Speech Recognition)
const voiceSearchBtn = document.getElementById('voice-search-btn');
const destinationInput = document.getElementById('destination-input');
const voiceStatus = document.getElementById('voice-status');
const voiceText = document.getElementById('voice-text');

if (voiceSearchBtn && 'webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    voiceSearchBtn.addEventListener('click', () => {
        recognition.start();
        if (voiceStatus) voiceStatus.style.display = 'flex';
        if (voiceText) voiceText.innerText = 'Listening...';
    });

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (destinationInput) destinationInput.value = transcript;
        if (voiceStatus) voiceStatus.style.display = 'none';
        
        // Auto search if transcript looks like a command
        if (transcript.toLowerCase().includes('show') || transcript.toLowerCase().includes('search')) {
            handleSearch();
        }
    };

    recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        if (voiceStatus) voiceStatus.style.display = 'none';
    };

    recognition.onend = () => {
        if (voiceStatus) voiceStatus.style.display = 'none';
    };
}

// Search Logic
const searchBtn = document.getElementById('search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', handleSearch);
}

function handleSearch() {
    if (!destinationInput) return;
    const query = destinationInput.value.trim();
    if (query) {
        // Simple heuristic to extract city from "Show me Bangalore" or "Hotels in Paris"
        let city = query;
        const keywords = ['show', 'me', 'in', 'search', 'for', 'best', 'places', 'hotels'];
        keywords.forEach(k => {
            city = city.toLowerCase().replace(k, '').trim();
        });
        
        window.location.href = `/map?city=${city}`;
    }
}

// Global Toast Notification System
window.showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `glass animate-fade`;
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 2rem;
        z-index: 1000;
        background: ${type === 'success' ? 'rgba(79, 70, 229, 0.9)' : 'rgba(239, 68, 68, 0.9)'};
        color: white;
        border-radius: 1rem;
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
};

// AI Chatbot Logic
function initChatbot() {
    const chatbotHtml = `
        <div class="chatbot-toggle" id="chatbot-toggle">
            <i class="fas fa-robot"></i>
        </div>
        <div class="chatbot-window glass" id="chatbot-window">
            <div class="chatbot-header">
                <span><i class="fas fa-robot"></i> AI Travel Assistant</span>
                <i class="fas fa-times" id="close-chatbot" style="cursor: pointer;"></i>
            </div>
            <div class="chatbot-messages" id="chatbot-messages">
                <div class="msg msg-bot">Hello! I'm your AI Travel Assistant. How can I help you plan your trip today?</div>
            </div>
            <div class="chatbot-input">
                <input type="text" id="chat-input" placeholder="Ask me anything...">
                <button id="send-chat" class="btn btn-primary" style="padding: 0.5rem;"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatbotHtml);

    const toggle = document.getElementById('chatbot-toggle');
    const window = document.getElementById('chatbot-window');
    const close = document.getElementById('close-chatbot');
    const input = document.getElementById('chat-input');
    const send = document.getElementById('send-chat');
    const messages = document.getElementById('chatbot-messages');

    toggle.onclick = () => window.style.display = window.style.display === 'flex' ? 'none' : 'flex';
    close.onclick = () => window.style.display = 'none';

    const addMessage = (text, type) => {
        const msg = document.createElement('div');
        msg.className = `msg msg-${type}`;
        msg.innerText = text;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    };

    const handleChat = () => {
        const text = input.value.trim();
        if (!text) return;

        addMessage(text, 'user');
        input.value = '';

        // Mock AI Response
        setTimeout(() => {
            let response = "That sounds like a great plan! I can help you find hotels and attractions in that area.";
            const lowText = text.toLowerCase();
            if (lowText.includes('bangalore')) response = "Bangalore is known as the Garden City! You should check out Vidhana Soudha, Lalbagh, and the Bangalore Palace.";
            else if (lowText.includes('tumkur')) response = "Tumkur has amazing spiritual and scenic spots! Don't miss DD Hills (Devarayanadurga), Mandaragiri Hill, and the Siddaganga Mutt.";
            else if (lowText.includes('budget')) response = "I can help you calculate your expenses in the Smart Budget Planner section. Just enter your budget and I'll plan your days!";
            else if (lowText.includes('hotel')) response = "I've marked the best hotels on the map in Red. You can find luxury stays like Taj West End or budget options like Treebo.";
            else if (lowText.includes('bus') || lowText.includes('transport')) response = "I've added major bus stands like Majestic and Tumkur KSRTC to the map in Green markers.";
            
            addMessage(response, 'bot');
        }, 1000);
    };

    send.onclick = handleChat;
    input.onkeypress = (e) => { if (e.key === 'Enter') handleChat(); };
}

window.addEventListener('DOMContentLoaded', initChatbot);
