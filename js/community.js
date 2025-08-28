// Configuration object for WhatsApp group links
// Add new communities by adding entries to this object
const WHATSAPP_GROUPS = {
    'adventure': {
        name: 'Adventure Seekers',
        description: 'Join fellow adventure enthusiasts',
        link: 'https://chat.whatsapp.com/your-adventure-group-link',
        icon: 'fa-hiking'
    },
    'photography': {
        name: 'Photography Enthusiasts',
        description: 'Share and learn photography tips',
        link: 'https://chat.whatsapp.com/your-photography-group-link',
        icon: 'fa-camera'
    },
    'food': {
        name: 'Food Explorers',
        description: 'Discover local cuisine together',
        link: 'https://chat.whatsapp.com/your-food-group-link',
        icon: 'fa-utensils'
    },
    'heritage': {
        name: 'Heritage Explorers',
        description: 'Explore historical places together',
        link: 'https://chat.whatsapp.com/your-heritage-group-link',
        icon: 'fa-landmark'
    }
};

// Function to join WhatsApp group
function joinCommunity(groupType) {
    const group = WHATSAPP_GROUPS[groupType];
    
    if (!group || !group.link) {
        alert('This community is not available at the moment.');
        return;
    }

    // Show confirmation dialog
    if (confirm(`You will be redirected to join the ${group.name} WhatsApp group. Continue?`)) {
        // Store join attempt in localStorage
        const joinedGroups = JSON.parse(localStorage.getItem('joinedGroups') || '[]');
        joinedGroups.push({
            type: groupType,
            name: group.name,
            joinedAt: new Date().toISOString()
        });
        localStorage.setItem('joinedGroups', JSON.stringify(joinedGroups));

        // Open WhatsApp group in new tab
        window.open(group.link, '_blank');
    }
}

// Function to generate community cards HTML
function generateCommunityCards() {
    const container = document.querySelector('.group-cards');
    if (!container) return;

    container.innerHTML = Object.entries(WHATSAPP_GROUPS)
        .map(([type, group]) => `
            <div class="group-card">
                <i class="fas ${group.icon}"></i>
                <h3>${group.name}</h3>
                <p>${group.description}</p>
                <div class="group-stats">
                    <span><i class="fas fa-users"></i> ${Math.floor(Math.random() * 500 + 500)} members</span>
                    <span><i class="fas fa-calendar"></i> ${Math.floor(Math.random() * 5 + 3)} events/month</span>
                </div>
                <button class="join-group-btn" data-group="${type}" onclick="joinCommunity('${type}')">
                    Join WhatsApp Group
                </button>
            </div>
        `).join('');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    generateCommunityCards();
}); 