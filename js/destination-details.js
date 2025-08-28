// Destination Details Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize interactive elements
    initializeMap();
    initializeJoinGroup();
    initializeShare();
    initializeImageGallery();
    
    // Initialize save functionality
    initializeSave();
    
    // Initialize trip planning buttons
    initializeTripPlanning();

    // Add click handlers for group join buttons
    document.querySelectorAll('.join-group-btn').forEach(button => {
        button.addEventListener('click', function() {
            const groupType = this.getAttribute('data-group');
            joinGroup(groupType);
        });
    });

    // Add click handlers to attraction cards
    const attractionCards = document.querySelectorAll('.attraction-card');
    attractionCards.forEach(card => {
        card.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            window.location.href = `attraction-details.html?id=${id}`;
        });
    });
});

// Map functionality
function initializeMap() {
    const mapButton = document.querySelector('.view-map');
    if (mapButton) {
        mapButton.addEventListener('click', showMap);
    }
}

function showMap() {
    const destination = document.querySelector('.hero-content h1').textContent;
    const mapUrl = getMapUrl(destination);
    window.open(mapUrl, '_blank');
}

function getMapUrl(destination) {
    const query = encodeURIComponent(`${destination}, Maharashtra, India`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

// Join group functionality
function initializeJoinGroup() {
    const joinButton = document.querySelector('.join-group');
    if (joinButton) {
        joinButton.addEventListener('click', joinGroup);
    }
}

function joinGroup(groupType) {
    let groupName, groupDescription, groupRules;
    
    // Set group specific content
    switch(groupType) {
        case 'adventure':
            groupName = 'Adventure Seekers';
            groupDescription = 'Join fellow adventure enthusiasts for thrilling experiences across Maharashtra. From trekking to camping, discover the wild side of travel!';
            groupRules = ['Respect fellow adventurers', 'Share safety tips', 'Follow group guidelines during activities', 'Help and support each other'];
            break;
        case 'photography':
            groupName = 'Photography Enthusiasts';
            groupDescription = 'Connect with photographers who love capturing Maharashtra\'s beauty. Share tips, organize photo walks, and showcase your best shots!';
            groupRules = ['Credit original photographers', 'Share camera settings when posting', 'Respect local photography rules', 'Give constructive feedback'];
            break;
        case 'food':
            groupName = 'Food Explorers';
            groupDescription = 'Discover Maharashtra\'s rich culinary heritage with fellow foodies. Find hidden gems, share recipes, and organize food trails!';
            groupRules = ['Share detailed food reviews', 'Respect dietary preferences', 'Support local eateries', 'Share authentic recipes'];
            break;
    }

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content welcome-modal">
            <div class="modal-header">
                <h2>Welcome to ${groupName}!</h2>
                <button class="close-btn">&times;</button>
            </div>
            <div class="group-welcome">
                <div class="group-intro">
                    <i class="fas fa-users group-icon"></i>
                    <p>${groupDescription}</p>
                </div>
                <div class="group-rules">
                    <h3>Group Guidelines</h3>
                    <ul>
                        ${groupRules.map(rule => `<li><i class="fas fa-check"></i> ${rule}</li>`).join('')}
                    </ul>
                </div>
                <div class="group-stats">
                    <div class="stat">
                        <i class="fas fa-user-friends"></i>
                        <span>Active Members</span>
                        <strong>${Math.floor(Math.random() * 50) + 150}</strong>
                    </div>
                    <div class="stat">
                        <i class="fas fa-calendar-alt"></i>
                        <span>Monthly Events</span>
                        <strong>${Math.floor(Math.random() * 8) + 4}</strong>
                    </div>
                    <div class="stat">
                        <i class="fas fa-comments"></i>
                        <span>Daily Messages</span>
                        <strong>${Math.floor(Math.random() * 100) + 100}+</strong>
                    </div>
                </div>
                <div class="action-buttons">
                    <button class="join-chat-btn">Join Group Chat</button>
                    <button class="view-events-btn">View Upcoming Events</button>
                </div>
            </div>
        </div>
    `;

    // Add styles for the welcome modal
    const style = document.createElement('style');
    style.textContent = `
        .welcome-modal {
            max-width: 600px;
            padding: 0;
            border-radius: 15px;
            overflow: hidden;
        }
        .modal-header {
            background: #27ae60;
            color: white;
            padding: 20px;
            position: relative;
        }
        .modal-header h2 {
            margin: 0;
            font-size: 1.5rem;
        }
        .close-btn {
            position: absolute;
            right: 15px;
            top: 15px;
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
        }
        .group-welcome {
            padding: 20px;
        }
        .group-intro {
            text-align: center;
            margin-bottom: 25px;
        }
        .group-icon {
            font-size: 3rem;
            color: #27ae60;
            margin-bottom: 15px;
        }
        .group-rules {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 25px;
        }
        .group-rules h3 {
            color: #2c3e50;
            margin-bottom: 15px;
        }
        .group-rules ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        .group-rules li {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
            color: #34495e;
        }
        .group-rules li i {
            color: #27ae60;
        }
        .group-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
            margin-bottom: 25px;
        }
        .stat {
            text-align: center;
            padding: 15px;
            background: #f8f9fa;
            border-radius: 10px;
        }
        .stat i {
            font-size: 1.5rem;
            color: #27ae60;
            margin-bottom: 5px;
        }
        .stat span {
            display: block;
            font-size: 0.9rem;
            color: #666;
            margin-bottom: 5px;
        }
        .stat strong {
            display: block;
            color: #2c3e50;
            font-size: 1.2rem;
        }
        .action-buttons {
            display: flex;
            gap: 15px;
        }
        .action-buttons button {
            flex: 1;
            padding: 12px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        .join-chat-btn {
            background: #27ae60;
            color: white;
        }
        .join-chat-btn:hover {
            background: #219a52;
        }
        .view-events-btn {
            background: #f8f9fa;
            color: #2c3e50;
            border: 1px solid #dee2e6 !important;
        }
        .view-events-btn:hover {
            background: #e9ecef;
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(modal);

    // Handle join chat button click
    modal.querySelector('.join-chat-btn').addEventListener('click', () => {
        // Show joining animation
        const joinBtn = modal.querySelector('.join-chat-btn');
        const originalText = joinBtn.textContent;
        joinBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Joining...';
        joinBtn.disabled = true;

        // Simulate joining process
        setTimeout(() => {
            // Show success message
            showNotification('Successfully joined the group!', 'success');
            
            // Store group membership in localStorage
            const groupData = {
                name: groupName,
                joinedAt: new Date().toISOString(),
                type: groupType
            };
            const joinedGroups = JSON.parse(localStorage.getItem('joinedGroups') || '[]');
            joinedGroups.push(groupData);
            localStorage.setItem('joinedGroups', JSON.stringify(joinedGroups));

            // Redirect to group chat
            window.location.href = `group-chat.html?group=${groupType}&joined=true`;
        }, 1500);
    });

    // Handle view events button click
    modal.querySelector('.view-events-btn').addEventListener('click', () => {
        window.location.href = `group-events.html?group=${groupType}`;
    });

    // Handle close button click
    modal.querySelector('.close-btn').addEventListener('click', () => {
        modal.remove();
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

// Share functionality
function initializeShare() {
    const shareButton = document.querySelector('.share');
    if (shareButton) {
        shareButton.addEventListener('click', shareDestination);
    }
}

function shareDestination() {
    const destination = document.querySelector('.hero-content h1').textContent;
    const url = window.location.href;

    if (navigator.share) {
        navigator.share({
            title: `Visit ${destination} - Maharashtra Travel Community`,
            text: `Check out ${destination} on Maharashtra Travel Community!`,
            url: url
        }).catch(console.error);
    } else {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <button class="close-btn">&times;</button>
                <div class="share-modal">
                    <h2>Share this Destination</h2>
                    <div class="share-options">
                        <button onclick="window.open('https://www.facebook.com/sharer/sharer.php?u=${url}', '_blank')">
                            <i class="fab fa-facebook"></i> Share on Facebook
                        </button>
                        <button onclick="window.open('https://twitter.com/intent/tweet?url=${url}&text=Check out ${destination} on Maharashtra Travel Community!', '_blank')">
                            <i class="fab fa-twitter"></i> Share on Twitter
                        </button>
                        <button onclick="copyLink('${url}')">
                            <i class="fas fa-link"></i> Copy Link
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const closeBtn = modal.querySelector('.close-btn');
        closeBtn.addEventListener('click', () => modal.remove());

        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
    }
}

// Image gallery functionality
function initializeImageGallery() {
    const attractionCards = document.querySelectorAll('.attraction-card');
    attractionCards.forEach(card => {
        card.addEventListener('click', function() {
            const image = this.querySelector('img');
            const title = this.querySelector('h3').textContent;
            
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <button class="close-btn">&times;</button>
                    <div class="image-modal">
                        <img src="${image.src}" alt="${image.alt}">
                        <h3>${title}</h3>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const closeBtn = modal.querySelector('.close-btn');
            closeBtn.addEventListener('click', () => modal.remove());

            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.remove();
            });
        });
    });
}

// Utility functions
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function copyLink(url) {
    navigator.clipboard.writeText(url).then(() => {
        showNotification('Link copied to clipboard!');
    }).catch(console.error);
}

// Save Functionality
function initializeSave() {
    const saveBtn = document.querySelector('.save-btn');
    let isSaved = false;
    
    saveBtn.addEventListener('click', function() {
        isSaved = !isSaved;
        this.innerHTML = isSaved ? 
            '<i class="fas fa-bookmark"></i> Saved' : 
            '<i class="fas fa-bookmark"></i> Save';
        
        showNotification(
            isSaved ? 'Destination saved!' : 'Destination removed from saved',
            isSaved ? 'success' : 'info'
        );
    });
}

// Trip Planning Functionality
function initializeTripPlanning() {
    const planButtons = document.querySelectorAll('.plan-btn');
    
    planButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.trim();
            handleTripPlanning(action);
        });
    });
}

// Handle trip planning actions
function handleTripPlanning(action) {
    switch(action) {
        case 'Create Trip':
            showCreateTripModal();
            break;
        case 'Join Group':
            showJoinGroupModal();
            break;
        case 'View Map':
            showMap();
            break;
    }
}

// Show Create Trip Modal
function showCreateTripModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Create New Trip</h3>
                <button class="close-btn">&times;</button>
            </div>
            <form id="createTripForm">
                <div class="form-group">
                    <label>Trip Name</label>
                    <input type="text" required>
                </div>
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="date" required>
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="date" required>
                </div>
                <div class="form-group">
                    <label>Number of People</label>
                    <input type="number" min="1" required>
                </div>
                <button type="submit" class="submit-btn">Create Trip</button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        .modal-content {
            background: white;
            padding: 20px;
            border-radius: 10px;
            width: 90%;
            max-width: 500px;
        }
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        .close-btn {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #7f8c8d;
        }
        .form-group {
            margin-bottom: 15px;
        }
        .form-group label {
            display: block;
            margin-bottom: 5px;
            color: #2c3e50;
        }
        .form-group input {
            width: 100%;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
        }
        .submit-btn {
            background: #3498db;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 4px;
            cursor: pointer;
            width: 100%;
        }
    `;
    document.head.appendChild(style);
    
    // Handle form submission
    modal.querySelector('form').addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Trip created successfully!', 'success');
        modal.remove();
    });
    
    // Handle modal close
    modal.querySelector('.close-btn').addEventListener('click', function() {
        modal.remove();
    });
}

// Show Join Group Modal
function showJoinGroupModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Join Travel Group</h3>
                <button class="close-btn">&times;</button>
            </div>
            <div class="available-groups">
                <div class="group-card">
                    <h4>Weekend Explorers</h4>
                    <p>5 members • 2 days • Starting tomorrow</p>
                    <button class="join-btn">Join Group</button>
                </div>
                <div class="group-card">
                    <h4>Cultural Tour</h4>
                    <p>8 members • 3 days • Starting next week</p>
                    <button class="join-btn">Join Group</button>
                </div>
                <div class="group-card">
                    <h4>Adventure Seekers</h4>
                    <p>3 members • 1 day • Starting today</p>
                    <button class="join-btn">Join Group</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .available-groups {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        .group-card {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 8px;
            border: 1px solid #dee2e6;
        }
        .group-card h4 {
            margin: 0 0 5px 0;
            color: #2c3e50;
        }
        .group-card p {
            margin: 0 0 10px 0;
            color: #7f8c8d;
            font-size: 0.9rem;
        }
        .join-btn {
            background: #3498db;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 4px;
            cursor: pointer;
            transition: background 0.3s ease;
        }
        .join-btn:hover {
            background: #2980b9;
        }
    `;
    document.head.appendChild(style);
    
    // Handle join button clicks
    modal.querySelectorAll('.join-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Successfully joined the group!', 'success');
            modal.remove();
        });
    });
    
    // Handle modal close
    modal.querySelector('.close-btn').addEventListener('click', function() {
        modal.remove();
    });
}

// Attraction data
const attractions = {
    'gateway': {
        title: 'Gateway of India',
        description: 'Iconic monument overlooking the Arabian Sea',
        image: 'images/gateway-of-india.jpg'
    },
    'marine': {
        title: 'Marine Drive',
        description: 'Queen\'s Necklace - 3.6km long promenade',
        image: 'images/marine-drive.jpg'
    },
    'juhu': {
        title: 'Juhu Beach',
        description: 'Popular beach with street food and activities',
        image: 'images/juhu-beach.jpg'
    },
    'elephanta': {
        title: 'Elephanta Caves',
        description: 'Ancient rock-cut caves on Elephanta Island',
        image: 'images/elephanta-caves.jpg'
    }
};

// Join group functionality
function joinGroup() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h2>Join Travel Group</h2>
            <div class="group-options">
                <div class="group-option">
                    <h3>Weekend Explorers</h3>
                    <p>Join fellow weekend travelers for short but exciting trips</p>
                    <ul>
                        <li>Weekend getaways</li>
                        <li>Flexible schedules</li>
                        <li>Group activities</li>
                    </ul>
                    <button onclick="selectGroup('weekend')">Join Group</button>
                </div>
                <div class="group-option">
                    <h3>Cultural Tour</h3>
                    <p>Explore the rich cultural heritage of Maharashtra</p>
                    <ul>
                        <li>Heritage walks</li>
                        <li>Local experiences</li>
                        <li>Traditional events</li>
                    </ul>
                    <button onclick="selectGroup('cultural')">Join Group</button>
                </div>
                <div class="group-option">
                    <h3>Adventure Seekers</h3>
                    <p>For those who love thrilling experiences</p>
                    <ul>
                        <li>Trekking trips</li>
                        <li>Adventure sports</li>
                        <li>Nature camping</li>
                    </ul>
                    <button onclick="selectGroup('adventure')">Join Group</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Handle group selection
function selectGroup(groupType) {
    // Show success notification
    showNotification('Successfully joined the group!');
    
    // Remove modal
    document.querySelector('.modal').remove();
    
    // Redirect to group chat after a brief delay
    setTimeout(() => {
        window.location.href = `group-chat.html?group=${groupType}&joined=true`;
    }, 1500);
}

// Sample destination data (in a real app, this would come from a backend)
const destinationData = {
    name: "Mumbai",
    image: "images/destinations/mumbai.jpeg",
    visitorCount: 1250,
    rating: 4.5,
    location: "Maharashtra, India",
    description: "Mumbai, the financial capital of India, is a vibrant metropolis that perfectly blends tradition with modernity. From historic landmarks to bustling markets, this city offers an unforgettable experience for every traveler.",
    bestTimeToVisit: "October to March",
    howToReach: "Mumbai is well-connected by air, rail, and road. Chhatrapati Shivaji International Airport serves international and domestic flights. The city has two major railway stations: CST and Mumbai Central.",
    safetyTips: [
        "Keep your valuables secure in crowded areas",
        "Use registered taxis or ride-sharing services",
        "Be cautious when visiting beaches at night",
        "Follow local customs and dress modestly"
    ],
    attractions: [
        {
            id: 1,
            name: "Gateway of India",
            image: "images/attractions/gateway-of-india.jpg",
            description: "Iconic monument overlooking the Arabian Sea"
        },
        {
            id: 2,
            name: "Marine Drive",
            image: "images/attractions/marine-drive.jpg",
            description: "Queen's Necklace - 3.6km long promenade"
        },
        {
            id: 3,
            name: "Juhu Beach",
            image: "images/attractions/juhu-beach.jpg",
            description: "Popular beach with street food and activities"
        }
    ],
    events: [
        {
            id: 1,
            title: "Mumbai Food Festival",
            date: "2024-04-15",
            time: "10:00",
            location: "Bandra Bandstand",
            description: "Experience the diverse culinary heritage of Mumbai",
            maxParticipants: 200,
            currentParticipants: 150
        },
        {
            id: 2,
            title: "Heritage Walk",
            date: "2024-04-20",
            time: "09:00",
            location: "Fort Area",
            description: "Explore the historic architecture of South Mumbai",
            maxParticipants: 50,
            currentParticipants: 30
        }
    ],
    travelers: [
        {
            id: 1,
            name: "John Doe",
            avatar: "images/profile.jpg",
            status: "going",
            visitDate: "2024-04-10"
        },
        {
            id: 2,
            name: "Jane Smith",
            avatar: "images/profile.jpg",
            status: "visited",
            visitDate: "2024-03-15"
        }
    ],
    coordinates: {
        lat: 19.0760,
        lng: 72.8777
    }
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadDestinationData();
    initializeMap();
    setupEventListeners();
});

// Load destination data
function loadDestinationData() {
    // Update header
    document.getElementById('destinationImage').src = destinationData.image;
    document.getElementById('destinationName').textContent = destinationData.name;
    document.getElementById('visitorCount').textContent = destinationData.visitorCount;
    document.getElementById('rating').textContent = destinationData.rating;
    document.getElementById('location').textContent = destinationData.location;

    // Update overview
    document.getElementById('destinationDescription').textContent = destinationData.description;
    document.getElementById('bestTimeToVisit').textContent = destinationData.bestTimeToVisit;
    document.getElementById('howToReach').textContent = destinationData.howToReach;

    // Update safety tips
    const safetyTipsList = document.getElementById('safetyTips');
    destinationData.safetyTips.forEach(tip => {
        const li = document.createElement('li');
        li.textContent = tip;
        safetyTipsList.appendChild(li);
    });

    // Load attractions
    loadAttractions();

    // Load events
    loadEvents();

    // Load travelers
    loadTravelers();
}

// Load attractions
function loadAttractions() {
    const attractionsGrid = document.getElementById('attractionsGrid');
    attractionsGrid.innerHTML = '';

    destinationData.attractions.forEach(attraction => {
        const card = document.createElement('div');
        card.className = 'attraction-card';
        card.innerHTML = `
            <img src="${attraction.image}" alt="${attraction.name}" class="attraction-image">
            <div class="attraction-content">
                <h3 class="attraction-title">${attraction.name}</h3>
                <p class="attraction-description">${attraction.description}</p>
            </div>
        `;
        attractionsGrid.appendChild(card);
    });
}

// Load events
function loadEvents() {
    const eventsGrid = document.getElementById('eventsGrid');
    eventsGrid.innerHTML = '';

    destinationData.events.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.innerHTML = `
            <div class="event-header">
                <h3 class="event-title">${event.title}</h3>
                <div class="event-datetime">
                    ${formatDate(event.date)} at ${event.time}
                </div>
            </div>
            <div class="event-content">
                <p class="event-description">${event.description}</p>
                <div class="event-footer">
                    <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                    <span><i class="fas fa-users"></i> ${event.currentParticipants}/${event.maxParticipants}</span>
                </div>
            </div>
        `;
        eventsGrid.appendChild(card);
    });
}

// Load travelers
function loadTravelers() {
    const travelersGrid = document.getElementById('travelersGrid');
    travelersGrid.innerHTML = '';

    destinationData.travelers.forEach(traveler => {
        const card = document.createElement('div');
        card.className = 'traveler-card';
        card.innerHTML = `
            <img src="${traveler.avatar}" alt="${traveler.name}" class="traveler-avatar">
            <h3 class="traveler-name">${traveler.name}</h3>
            <span class="traveler-status status-${traveler.status}">
                ${traveler.status === 'going' ? 'Going Soon' : 'Recently Visited'}
            </span>
            <div class="traveler-date">
                ${formatDate(traveler.visitDate)}
            </div>
        `;
        travelersGrid.appendChild(card);
    });
}

// Initialize map
function initializeMap() {
    const map = L.map('destinationMap').setView([destinationData.coordinates.lat, destinationData.coordinates.lng], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Add destination marker
    L.marker([destinationData.coordinates.lat, destinationData.coordinates.lng])
        .addTo(map)
        .bindPopup(destinationData.name)
        .openPopup();
}

// Setup event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const tabId = tab.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // Create event button
    document.querySelector('.create-event-btn').addEventListener('click', () => {
        document.getElementById('createEventModal').style.display = 'block';
    });

    // Close modal
    document.querySelector('.close-modal').addEventListener('click', () => {
        document.getElementById('createEventModal').style.display = 'none';
    });

    // Create event form
    document.getElementById('createEventForm').addEventListener('submit', (e) => {
        e.preventDefault();
        // In a real app, this would send data to a backend
        console.log('Creating new event...');
        document.getElementById('createEventModal').style.display = 'none';
    });

    // Traveler filter
    document.getElementById('travelerFilter').addEventListener('change', (e) => {
        const filter = e.target.value;
        filterTravelers(filter);
    });

    // Chat input
    document.getElementById('sendMessage').addEventListener('click', sendMessage);
    document.getElementById('messageInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Map controls
    document.getElementById('showAmenities').addEventListener('click', showAmenities);
    document.getElementById('shareLocation').addEventListener('click', shareLocation);
}

// Switch tabs
function switchTab(tabId) {
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-tab') === tabId) {
            tab.classList.add('active');
        }
    });

    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === tabId) {
            pane.classList.add('active');
        }
    });
}

// Filter travelers
function filterTravelers(filter) {
    const travelers = document.querySelectorAll('.traveler-card');
    travelers.forEach(traveler => {
        const status = traveler.querySelector('.traveler-status').classList.contains('status-going') ? 'going' : 'visited';
        if (filter === 'all' || filter === status) {
            traveler.style.display = 'block';
        } else {
            traveler.style.display = 'none';
        }
    });
}

// Send chat message
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();
    
    if (message) {
        const chatMessages = document.getElementById('chatMessages');
        const messageElement = document.createElement('div');
        messageElement.className = 'chat-message sent';
        messageElement.innerHTML = `
            <div class="message-content">${message}</div>
        `;
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        input.value = '';
    }
}

// Show amenities on map
function showAmenities() {
    // In a real app, this would fetch nearby amenities from a backend
    console.log('Showing amenities...');
}

// Share location
function shareLocation() {
    // In a real app, this would use the Web Share API or similar
    console.log('Sharing location...');
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
} 