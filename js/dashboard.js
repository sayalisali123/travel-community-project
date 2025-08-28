// Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize search functionality
    initializeSearch();
    
    // Initialize language selector
    initializeLanguageSelector();
    
    // Initialize notifications
    initializeNotifications();
    
    // Initialize trip joining functionality
    initializeTripJoining();
    
    // Initialize sidebar navigation
    initializeSidebarNav();
    
    // Initialize group join buttons
    initializeGroupButtons();
});

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const destinations = document.querySelectorAll('.destination-card');
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        destinations.forEach(destination => {
            const title = destination.querySelector('h3').textContent.toLowerCase();
            const description = destination.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                destination.style.display = 'block';
            } else {
                destination.style.display = 'none';
            }
        });
    });
}

// Language selector functionality
function initializeLanguageSelector() {
    const languageSelect = document.querySelector('.language-selector select');
    
    languageSelect.addEventListener('change', function(e) {
        const selectedLanguage = e.target.value;
        // Here you would typically implement language switching logic
        console.log('Language changed to:', selectedLanguage);
    });
}

// Notifications functionality
function initializeNotifications() {
    const notifications = document.querySelector('.notifications');
    
    notifications.addEventListener('click', function() {
        // Here you would typically show a notifications panel
        console.log('Notifications clicked');
    });
}

// Trip joining functionality
function initializeTripJoining() {
    const joinButtons = document.querySelectorAll('.join-btn');
    
    joinButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const tripCard = e.target.closest('.trip-card');
            const tripName = tripCard.querySelector('h3').textContent;
            
            // Show confirmation dialog
            if (confirm(`Are you sure you want to join the ${tripName}?`)) {
                // Here you would typically make an API call to join the trip
                e.target.textContent = 'Joined!';
                e.target.style.background = '#27ae60';
                e.target.disabled = true;
                
                // Show success message
                showNotification('Successfully joined the trip!', 'success');
            }
        });
    });
}

// Sidebar navigation functionality
function initializeSidebarNav() {
    const navItems = document.querySelectorAll('.sidebar-nav li');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove active class from all items
            navItems.forEach(navItem => navItem.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get the link and navigate to it
            const link = this.querySelector('a');
            if (link && link.href && link.href !== '#') {
                window.location.href = link.href;
            }
        });
    });
}

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Logout functionality
document.querySelector('.logout-btn').addEventListener('click', function(e) {
    e.preventDefault();
    if (confirm('Are you sure you want to logout?')) {
        // Here you would typically handle logout logic
        window.location.href = 'index.html';
    }
});

function initializeGroupButtons() {
    document.querySelectorAll('.join-group-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const groupType = this.getAttribute('data-group');
            joinGroup(groupType);
        });
    });
}

function joinGroup(groupType) {
    // WhatsApp group links for different communities
    const whatsappGroups = {
        'adventure': 'https://chat.whatsapp.com/your-adventure-group-link',
        'photography': 'https://chat.whatsapp.com/your-photography-group-link',
        'food': 'https://chat.whatsapp.com/your-food-group-link',
        'heritage': 'https://chat.whatsapp.com/your-heritage-group-link',
        'cultural': 'https://chat.whatsapp.com/your-cultural-group-link'
    };

    // Get the WhatsApp group link
    const groupLink = whatsappGroups[groupType];
    
    // Show confirmation dialog
    if (confirm('You will be redirected to join the WhatsApp group. Do you want to continue?')) {
        // Store group membership in localStorage
        const groupData = {
            type: groupType,
            joinedAt: new Date().toISOString()
        };
        const joinedGroups = JSON.parse(localStorage.getItem('joinedGroups') || '[]');
        joinedGroups.push(groupData);
        localStorage.setItem('joinedGroups', JSON.stringify(joinedGroups));

        // Redirect to WhatsApp group
        window.location.href = groupLink;
    }
}

// Add slideOut animation to existing CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style); 