// Chatbot Configuration
const chatbotConfig = {
    greetings: [
        "Hello! I'm your support assistant. How can I help you today?",
        "Hi there! Need help with something?",
        "Welcome! How can I assist you today?"
    ],
    responses: {
        tour_creation: {
            keywords: ['create tour', 'new tour', 'add tour', 'make tour'],
            response: "To create a new tour:\n1. Click 'Create Tour' in the sidebar\n2. Fill in tour details (title, date, duration)\n3. Add itinerary and pricing\n4. Upload images\n5. Click 'Publish'"
        },
        booking_management: {
            keywords: ['booking', 'reservation', 'manage booking'],
            response: "For booking management:\n1. Go to 'Bookings' in the sidebar\n2. View all your bookings\n3. Click on any booking to see details\n4. Confirm or cancel bookings\n5. Communicate with customers"
        },
        payment: {
            keywords: ['payment', 'pricing', 'money', 'cost', 'price'],
            response: "For payment and pricing:\n1. Set tour prices in the tour creation form\n2. View payments in the Bookings section\n3. Manage refunds and cancellations\n4. Track earnings in Analytics"
        },
        profile: {
            keywords: ['profile', 'account', 'settings', 'personal'],
            response: "To manage your profile:\n1. Click on 'Profile' in the sidebar\n2. Update your personal information\n3. Add/update profile picture\n4. Manage account settings"
        },
        default: {
            response: "I'm not sure about that. Could you please rephrase your question or check our help guides?"
        }
    }
};

// DOM Elements
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const sendMessage = document.getElementById('sendMessage');
const closeChatbot = document.getElementById('closeChatbot');

// Chatbot State
let isProcessing = false;

// Helper Functions
function getRandomGreeting() {
    return chatbotConfig.greetings[Math.floor(Math.random() * chatbotConfig.greetings.length)];
}

function getCurrentTime() {
    return new Date().toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: 'numeric',
        hour12: true 
    });
}

function createMessageElement(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = message;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = getCurrentTime();
    
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    
    return messageDiv;
}

function addMessage(message, type) {
    const messageElement = createMessageElement(message, type);
    chatbotMessages.appendChild(messageElement);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    chatbotMessages.appendChild(typingDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    return typingDiv;
}

function findBestResponse(message) {
    const lowercaseMessage = message.toLowerCase();
    
    for (const [category, data] of Object.entries(chatbotConfig.responses)) {
        if (category === 'default') continue;
        
        const hasKeyword = data.keywords.some(keyword => 
            lowercaseMessage.includes(keyword.toLowerCase())
        );
        
        if (hasKeyword) {
            return data.response;
        }
    }
    
    return chatbotConfig.responses.default.response;
}

async function processMessage(message) {
    if (isProcessing) return;
    isProcessing = true;
    
    // Add user message
    addMessage(message, 'user');
    
    // Show typing indicator
    const typingIndicator = showTypingIndicator();
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
    
    // Remove typing indicator
    typingIndicator.remove();
    
    // Get and add bot response
    const response = findBestResponse(message);
    addMessage(response, 'bot');
    
    isProcessing = false;
}

// Event Listeners
sendMessage.addEventListener('click', () => {
    const message = chatbotInput.value.trim();
    if (message) {
        processMessage(message);
        chatbotInput.value = '';
    }
});

chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const message = chatbotInput.value.trim();
        if (message) {
            processMessage(message);
            chatbotInput.value = '';
        }
    }
});

closeChatbot.addEventListener('click', () => {
    window.location.href = 'help-center.html';
});

// Initialize chatbot
document.addEventListener('DOMContentLoaded', () => {
    // Clear any existing messages
    chatbotMessages.innerHTML = '';
    
    // Add initial greeting
    addMessage(getRandomGreeting(), 'bot');
}); 