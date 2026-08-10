// Bot data
let conversationHistory = [];

const botsData = {
  "bots": [
    {
      "id": 1,
      "name": "CyberGuard Bot",
      "title": "Cyber Security Assistant",
      "description": "Analyzes and improves your cyber hygiene practices",
      "icon": "assets/shield.png",
      "color": "#e74c3c"
    },
    {
      "id": 2,
      "name": "Wise Advisor Bot", 
      "title": "Life Guidance Counselor",
      "description": "Provides thoughtful advice and guidance for life decisions",
      "icon": "assets/wise-owl.png",
      "color": "#3498db"
    },
    {
      "id": 3,
      "name": "Empathy Bot",
      "title": "Compassionate Listener", 
      "description": "Listens to your problems with understanding and compassion",
      "icon": "assets/empathy-bot.png",
      "color": "#9b59b6"
    },
    {
      "id": 4,
      "name": "Roast Master Bot",
      "title": "Witty Roast Specialist",
      "description": "Listens to you and delivers clever roasts in return",
      "icon": "assets/roast-master.png",
      "color": "#e67e22"
    },
    {
      "id": 5,
      "name": "Energy Mirror Bot",
      "title": "Vibe Synchronizer",
      "description": "Matches and amplifies your current energy level perfectly",
      "icon": "assets/bolt.png",
      "color": "#f39c12"
    },
    {
      "id": 6,
      "name": "Zen Bot",
      "title": "Meditation & Calm Guide",
      "description": "Helps you find calm, inner peace, and mindfulness",
      "icon": "assets/zen.png",
      "color": "#27ae60"
    },
    {
      "id": 7,
      "name": "Meme Lord Bot",
      "title": "Professional Meme Curator", 
      "description": "Responds to everything with perfectly matched memes",
      "icon": "assets/meme-lord.png",
      "color": "#8e44ad"
    }
  ]
};

const botMessages = {
    1: `CyberGuard Bot activated!

I'm ready to analyze your digital security and help improve your cyber hygiene. I can check your passwords, review your privacy settings, and guide you through securing your online accounts.

What would you like to secure today?`,

    2: `Wise Advisor Bot here!

I'm ready to provide thoughtful guidance for any life decisions or challenges you're facing. Whether it's career advice, relationship guidance, or personal growth strategies, I'm here to help.

What's on your mind?`,

    3: `Empathy Bot listening...

I'm here to understand and support you through whatever you're experiencing. I offer a safe space where you can share your feelings without judgment.

Please tell me what's on your heart today.`,

    4: `Roast Master Bot locked and loaded!

Ready to deliver some witty burns and playful roasts! I'll keep it fun and clever while giving you the comedic reality check you're looking for.

What do you want me to roast?`,

    5: `Energy Mirror Bot syncing to your vibe!

I'll match whatever energy you bring - whether you're excited, chill, frustrated, or anything in between. I adapt to your mood perfectly.

What's your current energy level?`,

    6: `Zen Bot in peaceful mode...

I'm here to help you find calm and inner peace. Through guided breathing, mindfulness techniques, and gentle wisdom, we'll work together to center your mind.

Take a deep breath and tell me what's causing you stress.`,

    7: `Meme Lord Bot reporting for duty!

Ready to respond with the perfect memes for any situation! Whether you need reaction memes, wholesome content, or something to make you laugh, I've got the perfect meme for every mood.

What's happening that needs meme treatment?`
};


// --- HOMEPAGE LOGIC ---

// Function to create a bot card
function createBotCard(bot) {
    const card = document.createElement('div');
    card.className = 'bot-card';
    card.setAttribute('data-bot-id', bot.id);
    
    card.innerHTML = `
        <img src="${bot.icon}" alt="${bot.name}" class="bot-icon">
        <h3 class="bot-name">${bot.name}</h3>
        <p class="bot-title">${bot.title}</p>
        <p class="bot-description">${bot.description}</p>
        <button class="bot-button" data-bot-id="${bot.id}" data-bot-name="${bot.name}">
            Chat with ${bot.name}
        </button>
    `;
    
    return card;
}

// Function to handle bot button clicks - UPDATED for redirection
// Function to handle bot button clicks - UPDATED for redirection
function handleBotButtonClick(event) {
    const button = event.target;
    const botId = parseInt(button.getAttribute('data-bot-id'));
    const botName = button.getAttribute('data-bot-name');
    
    console.log(`User selected bot: ${botName} (ID: ${botId})`);
    
    // Redirect to a new chat page with the botId as a URL parameter
    window.location.href = `/chat.html?botId=${botId}`;
    
    // Prevent any default behavior
    event.preventDefault();
    event.stopPropagation();
}

// Function to render all bot cards on the homepage
function renderBotCards() {
    const botGrid = document.getElementById('botGrid');
    if (!botGrid) {
        console.error('Bot grid element not found');
        return;
    }
    
    botsData.bots.forEach(bot => {
        const botCard = createBotCard(bot);
        botGrid.appendChild(botCard);
    });
    
    // Add click event listeners to all bot buttons after rendering
    const botButtons = document.querySelectorAll('.bot-button');
    botButtons.forEach(button => {
        button.addEventListener('click', handleBotButtonClick);
    });
}

// Function to add interactive effects
function addInteractiveEffects() {
    const botCards = document.querySelectorAll('.bot-card');
    botCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}


// --- CHAT PAGE LOGIC ---

// Function to render the chat page
function renderChatPage(bot) {
    const chatHeader = document.getElementById('chatHeader');
    chatHeader.innerHTML = `
        <a href="index.html" class="back-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        </a>
        <div class="chat-header-info">
            <img src="${bot.icon}" alt="${bot.name}" class="chat-bot-icon">
            <div class="chat-bot-name">${bot.name}</div>
        </div>
    `;

    const chatInput = document.getElementById('chatInput');
    const chatSendButton = document.getElementById('chatSendButton');
    
    // Set up event listeners for the chat interface
    chatSendButton.addEventListener('click', () => handleChatSubmit(bot.id));
    chatInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            handleChatSubmit(bot.id);
        }
    });

    // Display the bot's initial message
    const initialMessage = botMessages[bot.id];
    displayMessage('bot', initialMessage, bot.icon);
    
    // Set a variable to keep track of the current bot's color for styling
    document.documentElement.style.setProperty('--current-bot-color', bot.color);
}

// Function to send message to the bot and get a response
async function sendMessageToBot(botId, message) {
    try {
        const response = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                botId: botId,
                message: message,
                history: conversationHistory,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error);
        }

        const data = await response.json();
        return data.response; // Return the bot's text response

    } catch (error) {
        console.error('Error sending message:', error);
        return 'Sorry, I am having trouble connecting to the AI. Please try again later.';
    }
}

// Function to display a message in the chat history
// NEW: Function to display a message in the chat history
function displayMessage(sender, message, iconUrl = null) {
    const chatHistory = document.getElementById('chatHistory');
    const messageContainer = document.createElement('div');
    messageContainer.classList.add('chat-message-container');
    messageContainer.classList.add(sender === 'user' ? 'user-message' : 'bot-message');

    if (sender === 'bot' && iconUrl) {
        const botIcon = document.createElement('img');
        botIcon.src = iconUrl;
        botIcon.alt = "Bot Icon";
        botIcon.classList.add('message-icon');
        messageContainer.appendChild(botIcon);
    }
    
    const messageElement = document.createElement('div');
    messageElement.classList.add('chat-message');
    messageElement.textContent = message;
    messageContainer.appendChild(messageElement);

    // Add feedback buttons for bot messages
    if (sender === 'bot') {
        const feedbackContainer = document.createElement('div');
        feedbackContainer.classList.add('feedback-container');
        feedbackContainer.innerHTML = `
            <button class="feedback-button" data-rating="up">👍</button>
            <button class="feedback-button" data-rating="down">👎</button>
        `;
        messageContainer.appendChild(feedbackContainer);
    }

    chatHistory.appendChild(messageContainer);
    chatHistory.scrollTop = chatHistory.scrollHeight; // Scroll to the bottom
}

// Function to handle the chat input and send button
async function handleChatSubmit(botId) {
    const chatInput = document.getElementById('chatInput');
    const userMessage = chatInput.value.trim();

    if (userMessage === '') return;
    
    // Display user's message and add to history
    displayMessage('user', userMessage);
    conversationHistory.push({ role: 'user', parts: [{ text: userMessage }] });

    // Clear input field
    chatInput.value = '';

    // Get bot's response
    const botResponse = await sendMessageToBot(botId, userMessage);

    // Display bot's message and add to history
    displayMessage('bot', botResponse);
    conversationHistory.push({ role: 'model', parts: [{ text: botResponse }] });
}


// --- MAIN INITIALIZATION LOGIC ---

document.addEventListener('DOMContentLoaded', function() {
    const path = window.location.pathname;
    const queryParams = new URLSearchParams(window.location.search);
    const botId = queryParams.get('botId');
    
    // Check if we are on the chat page and a botId is present
    if (path.includes('chat.html') && botId) {
        const bot = botsData.bots.find(b => b.id === parseInt(botId));
        if (bot) {
            renderChatPage(bot);
        } else {
            // Redirect to homepage if botId is invalid
            window.location.href = '/index.html';
        }
    } else if (path === '/' || path.includes('index.html')) {
        // Otherwise, render the homepage content
        renderBotCards();
        addInteractiveEffects();
    }
});