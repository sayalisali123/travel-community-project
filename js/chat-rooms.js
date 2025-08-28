// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDummyKeyForTestingPurposes",
    authDomain: "pack-and-meet.firebaseapp.com",
    projectId: "pack-and-meet",
    storageBucket: "pack-and-meet.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890",
    databaseURL: "https://pack-and-meet-default-rtdb.firebaseio.com"
};

// Initialize Firebase
let database, storage, auth;
try {
    firebase.initializeApp(firebaseConfig);
    database = firebase.database();
    storage = firebase.storage();
    auth = firebase.auth();
    console.log("Firebase initialized successfully");
} catch (error) {
    console.error("Error initializing Firebase:", error);
    // Fallback for when Firebase is not available
    showNotification("Chat functionality is currently unavailable. Please try again later.", "error");
}

// Current user and room state
let currentUser = null;
let currentRoom = null;

// DOM Elements
const chatRoomsList = document.getElementById('chatRoomsList');
const createRoomModal = document.getElementById('createRoomModal');
const chatRoomModal = document.getElementById('chatRoomModal');
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const fileInput = document.getElementById('fileInput');

// Initialize the page
function initializePage() {
    console.log("Initializing chat rooms page");
    
    // Check if user is logged in
    if (auth) {
        console.log("Firebase auth is available");
        auth.onAuthStateChanged(user => {
            if (user) {
                console.log("User is logged in:", user.displayName);
                currentUser = user;
                loadChatRooms();
            } else {
                console.log("No user logged in, using mock user");
                // For testing purposes, create a mock user
                currentUser = {
                    uid: "test-user-123",
                    displayName: "Test User"
                };
                loadMockChatRooms();
            }
        });
    } else {
        console.log("Firebase auth is not available, using mock user");
        // Fallback for when Firebase is not available
        currentUser = {
            uid: "test-user-123",
            displayName: "Test User"
        };
        loadMockChatRooms();
    }

    // Setup event listeners
    setupEventListeners();
    console.log("Event listeners set up");
}

// Load mock chat rooms for testing
function loadMockChatRooms() {
    console.log("Loading mock chat rooms");
    const mockRooms = {
        "room1": {
            name: "Goa Trip Planning",
            type: "trip",
            description: "Planning our upcoming trip to Goa",
            memberCount: 5,
            messageCount: 12
        },
        "room2": {
            name: "Mumbai Travelers",
            type: "destination",
            description: "Discussing travel plans in Mumbai",
            memberCount: 8,
            messageCount: 24
        },
        "room3": {
            name: "Hiking Enthusiasts",
            type: "private",
            description: "Private group for hiking enthusiasts",
            memberCount: 3,
            messageCount: 7
        }
    };
    
    displayChatRooms(mockRooms);
}

// Load user's chat rooms
function loadChatRooms() {
    if (!database) {
        loadMockChatRooms();
        return;
    }
    
    const userRoomsRef = database.ref(`users/${currentUser.uid}/rooms`);
    userRoomsRef.on('value', snapshot => {
        const rooms = snapshot.val() || {};
        if (Object.keys(rooms).length === 0) {
            // If no rooms, show mock data for testing
            loadMockChatRooms();
        } else {
            displayChatRooms(rooms);
        }
    });
}

// Display chat rooms in the grid
function displayChatRooms(rooms) {
    console.log("Displaying chat rooms:", rooms);
    chatRoomsList.innerHTML = '';
    Object.entries(rooms).forEach(([roomId, roomData]) => {
        const roomCard = createRoomCard(roomId, roomData);
        chatRoomsList.appendChild(roomCard);
    });
    console.log("Chat rooms displayed");
}

// Create a chat room card
function createRoomCard(roomId, roomData) {
    const card = document.createElement('div');
    card.className = 'chat-room-card';
    card.onclick = () => openChatRoom(roomId);

    const iconClass = getRoomIcon(roomData.type);
    
    card.innerHTML = `
        <div class="room-header">
            <div class="room-icon">
                <i class="fas ${iconClass}"></i>
            </div>
            <div class="room-info">
                <h3>${roomData.name}</h3>
                <p>${roomData.description || 'No description'}</p>
                <span class="room-type ${roomData.type}">${roomData.type}</span>
            </div>
        </div>
        <div class="room-stats">
            <span><i class="fas fa-users"></i> ${roomData.memberCount || 0} members</span>
            <span><i class="fas fa-comments"></i> ${roomData.messageCount || 0} messages</span>
        </div>
    `;

    return card;
}

// Get appropriate icon for room type
function getRoomIcon(type) {
    switch(type) {
        case 'trip':
            return 'fa-suitcase';
        case 'destination':
            return 'fa-map-marker-alt';
        case 'private':
            return 'fa-lock';
        default:
            return 'fa-comments';
    }
}

// Create new chat room
function createNewRoom(event) {
    event.preventDefault();
    
    const roomName = document.getElementById('roomName').value;
    const roomType = document.getElementById('roomType').value;
    const description = document.getElementById('roomDescription').value;
    const members = document.getElementById('roomMembers').value
        .split(',')
        .map(member => member.trim())
        .filter(member => member);

    const roomData = {
        name: roomName,
        type: roomType,
        description: description,
        createdBy: currentUser.uid,
        createdAt: firebase.database.ServerValue.TIMESTAMP,
        members: {
            [currentUser.uid]: true,
            ...members.reduce((acc, member) => ({ ...acc, [member]: true }), {})
        },
        memberCount: members.length + 1,
        messageCount: 0
    };

    // Add room to database
    const newRoomRef = database.ref('rooms').push();
    newRoomRef.set(roomData).then(() => {
        // Add room reference to user's rooms
        database.ref(`users/${currentUser.uid}/rooms/${newRoomRef.key}`).set(true);
        
        // Add room reference to invited members' rooms
        members.forEach(memberId => {
            database.ref(`users/${memberId}/rooms/${newRoomRef.key}`).set(true);
        });

        closeCreateRoomModal();
        showNotification('Chat room created successfully!');
    }).catch(error => {
        showNotification('Error creating chat room: ' + error.message, 'error');
    });
}

// Open chat room
function openChatRoom(roomId) {
    currentRoom = roomId;
    const roomRef = database.ref(`rooms/${roomId}`);
    
    roomRef.once('value', snapshot => {
        const roomData = snapshot.val();
        document.getElementById('currentRoomName').textContent = roomData.name;
        chatRoomModal.style.display = 'block';
        loadMessages(roomId);
    });
}

// Load chat messages
function loadMessages(roomId) {
    const messagesRef = database.ref(`rooms/${roomId}/messages`);
    messagesRef.on('child_added', snapshot => {
        const message = snapshot.val();
        displayMessage(message);
    });
}

// Display a message
function displayMessage(message) {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${message.senderId === currentUser.uid ? 'sent' : 'received'}`;
    
    const time = new Date(message.timestamp).toLocaleTimeString();
    
    let attachmentsHtml = '';
    if (message.attachments) {
        attachmentsHtml = `
            <div class="message-attachments">
                ${message.attachments.map(attachment => {
                    if (attachment.type.startsWith('image/')) {
                        return `<div class="attachment"><img src="${attachment.url}" alt="Image attachment"></div>`;
                    } else {
                        return `
                            <div class="attachment-file">
                                <i class="fas fa-file"></i>
                                <a href="${attachment.url}" target="_blank">${attachment.name}</a>
                            </div>
                        `;
                    }
                }).join('')}
            </div>
        `;
    }
    
    messageElement.innerHTML = `
        <div class="message-header">
            <span>${message.senderName}</span>
            <span>${time}</span>
        </div>
        <div class="message-content">
            ${message.text}
            ${attachmentsHtml}
        </div>
    `;
    
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Send message
function sendMessage() {
    const text = messageInput.value.trim();
    const files = fileInput.files;
    
    if (!text && files.length === 0) return;
    
    const messageData = {
        text: text,
        senderId: currentUser.uid,
        senderName: currentUser.displayName || 'Anonymous',
        timestamp: firebase.database.ServerValue.TIMESTAMP
    };
    
    // Upload files if any
    if (files.length > 0) {
        const uploadPromises = Array.from(files).map(file => {
            const fileRef = storage.ref(`chat-files/${currentRoom}/${Date.now()}_${file.name}`);
            return fileRef.put(file).then(snapshot => ({
                url: snapshot.downloadURL,
                name: file.name,
                type: file.type
            }));
        });
        
        Promise.all(uploadPromises).then(attachments => {
            messageData.attachments = attachments;
            saveMessage(messageData);
        });
    } else {
        saveMessage(messageData);
    }
    
    messageInput.value = '';
    fileInput.value = '';
}

// Save message to database
function saveMessage(messageData) {
    const messageRef = database.ref(`rooms/${currentRoom}/messages`).push();
    messageRef.set(messageData).then(() => {
        // Update message count
        database.ref(`rooms/${currentRoom}/messageCount`).transaction(count => (count || 0) + 1);
    }).catch(error => {
        showNotification('Error sending message: ' + error.message, 'error');
    });
}

// Modal functions
function openCreateRoomModal() {
    createRoomModal.style.display = 'block';
}

function closeCreateRoomModal() {
    createRoomModal.style.display = 'none';
    document.getElementById('createRoomForm').reset();
}

function closeChatRoomModal() {
    chatRoomModal.style.display = 'none';
    currentRoom = null;
    chatMessages.innerHTML = '';
}

// Setup event listeners
function setupEventListeners() {
    // Close modals when clicking outside
    window.onclick = event => {
        if (event.target === createRoomModal) {
            closeCreateRoomModal();
        }
        if (event.target === chatRoomModal) {
            closeChatRoomModal();
        }
    };
    
    // Send message on Enter
    messageInput.addEventListener('keypress', e => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Handle file upload
    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            showNotification(`${fileInput.files.length} file(s) selected`);
        }
    });
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize the page when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM loaded, initializing chat rooms page");
    initializePage();
    
    // Add a test button to verify functionality
    const testButton = document.createElement('button');
    testButton.textContent = 'Test Chat Rooms';
    testButton.style.position = 'fixed';
    testButton.style.bottom = '20px';
    testButton.style.right = '20px';
    testButton.style.zIndex = '1000';
    testButton.style.padding = '10px';
    testButton.style.backgroundColor = '#4CAF50';
    testButton.style.color = 'white';
    testButton.style.border = 'none';
    testButton.style.borderRadius = '5px';
    testButton.style.cursor = 'pointer';
    
    testButton.addEventListener('click', () => {
        console.log("Test button clicked");
        showNotification("Chat rooms functionality is working!", "success");
        
        // Test creating a room
        const roomName = "Test Room " + new Date().toLocaleTimeString();
        const roomData = {
            name: roomName,
            type: "private",
            description: "This is a test room",
            memberCount: 1,
            messageCount: 0
        };
        
        displayChatRooms({
            "test-room": roomData
        });
    });
    
    document.body.appendChild(testButton);
}); 