// Travel Buddies JavaScript

// Sample data for travel buddies (in a real application, this would come from a backend)
const travelBuddies = [
    {
        id: 1,
        name: "John Doe",
        profilePic: "https://via.placeholder.com/150",
        interests: ["Hiking", "Photography", "Local Food"],
        location: "Mumbai",
        status: "online",
        bio: "Passionate traveler looking for adventure buddies",
        isNew: true
    },
    {
        id: 2,
        name: "Jane Smith",
        profilePic: "https://via.placeholder.com/150",
        interests: ["Beach", "Yoga", "Culture"],
        location: "Pune",
        status: "offline",
        bio: "Love exploring new cultures and meeting people",
        isNew: false
    },
    // Add more sample buddies as needed
];

// DOM Elements
const buddiesGrid = document.getElementById('buddiesGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const connectModal = document.getElementById('connectModal');
const chatModal = document.getElementById('chatModal');
const logoutBtn = document.getElementById('logoutBtn');

// Current filter state
let currentFilter = 'all';
let searchQuery = '';

// Initialize the page
function init() {
    displayBuddies();
    setupEventListeners();
    checkAuth();
}

// Check if user is authenticated
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
        window.location.href = 'user-login.html';
    }
}

// Display buddies based on current filter and search
function displayBuddies() {
    const filteredBuddies = travelBuddies.filter(buddy => {
        const matchesFilter = currentFilter === 'all' || 
                            (currentFilter === 'online' && buddy.status === 'online') ||
                            (currentFilter === 'new' && buddy.isNew);
        
        const matchesSearch = buddy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            buddy.interests.some(interest => interest.toLowerCase().includes(searchQuery.toLowerCase()));
        
        return matchesFilter && matchesSearch;
    });

    buddiesGrid.innerHTML = filteredBuddies.map(buddy => `
        <div class="buddy-card">
            <div class="buddy-header">
                <img src="${buddy.profilePic}" alt="${buddy.name}" class="buddy-avatar">
                <div class="buddy-info">
                    <h3>${buddy.name}</h3>
                    <p><i class="fas fa-map-marker-alt"></i> ${buddy.location}</p>
                </div>
                ${buddy.status === 'online' ? '<span class="status-dot online"></span>' : ''}
            </div>
            <div class="buddy-interests">
                ${buddy.interests.map(interest => `<span class="interest-tag">${interest}</span>`).join('')}
            </div>
            <p class="buddy-bio">${buddy.bio}</p>
            <div class="buddy-actions">
                <button class="connect-btn" onclick="openConnectModal(${buddy.id})">
                    <i class="fas fa-user-plus"></i> Connect
                </button>
                <button class="chat-btn" onclick="openChatModal(${buddy.id})">
                    <i class="fas fa-comment"></i> Chat
                </button>
            </div>
        </div>
    `).join('');
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        displayBuddies();
    });

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            currentFilter = button.dataset.filter;
            displayBuddies();
        });
    });

    // Modal close buttons
    document.querySelectorAll('.cancel-btn').forEach(button => {
        button.addEventListener('click', () => {
            connectModal.style.display = 'none';
            chatModal.style.display = 'none';
        });
    });

    // Logout button
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    });

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === connectModal) {
            connectModal.style.display = 'none';
        }
        if (e.target === chatModal) {
            chatModal.style.display = 'none';
        }
    });
}

// Open connect modal
function openConnectModal(buddyId) {
    const buddy = travelBuddies.find(b => b.id === buddyId);
    document.getElementById('buddyName').textContent = buddy.name;
    document.getElementById('connectMessage').value = '';
    connectModal.style.display = 'block';
}

// Open chat modal
function openChatModal(buddyId) {
    const buddy = travelBuddies.find(b => b.id === buddyId);
    document.getElementById('chatBuddyName').textContent = buddy.name;
    document.getElementById('chatMessage').value = '';
    chatModal.style.display = 'block';
}

// Send connection request
document.getElementById('sendConnect').addEventListener('click', () => {
    const message = document.getElementById('connectMessage').value;
    if (message.trim()) {
        // In a real application, this would send the request to a backend
        showNotification('Connection request sent successfully!');
        connectModal.style.display = 'none';
    }
});

// Send chat message
document.getElementById('sendChat').addEventListener('click', () => {
    const message = document.getElementById('chatMessage').value;
    if (message.trim()) {
        // In a real application, this would send the message to a backend
        showNotification('Message sent successfully!');
        chatModal.style.display = 'none';
    }
});

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', init); 