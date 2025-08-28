document.addEventListener('DOMContentLoaded', function() {
    // Load user info
    const agencyName = localStorage.getItem('registeredAgency');
    if (agencyName) {
        document.getElementById('agencyName').textContent = agencyName;
    }

    // Initialize navigation
    initializeNavigation();

    // Load events from localStorage
    loadEvents();

    // Initialize event listeners
    initializeEventListeners();

    // Handle sidebar navigation
    const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
    const sections = document.querySelectorAll('.dashboard-section');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Update active state
            sidebarLinks.forEach(l => l.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');

            // Show target section
            sections.forEach(section => {
                section.style.display = section.id === targetId ? 'block' : 'none';
            });
        });
    });

    // Handle profile edit
    const editProfileBtn = document.querySelector('.edit-profile-btn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            // Here you would typically show an edit form
            alert('Profile edit functionality coming soon!');
        });
    }

    // Handle notification clicks
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach(item => {
        item.addEventListener('click', function() {
            // Here you would handle notification actions
            console.log('Notification clicked:', this.querySelector('.notification-content').textContent);
        });
    });

    // Handle event creation
    const createEventForm = document.querySelector('.create-event-form');
    if (createEventForm) {
        createEventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const eventData = {
                title: formData.get('title'),
                description: formData.get('description'),
                date: formData.get('date'),
                time: formData.get('time'),
                price: formData.get('price'),
                itinerary: formData.get('itinerary'),
                guidelines: formData.get('guidelines')
            };

            // Handle file uploads
            const photos = this.querySelector('input[type="file"]').files;

            // Here you would typically:
            // 1. Upload photos to your server
            // 2. Send event data to your backend
            // 3. Handle the response

            console.log('Event data:', eventData);
            console.log('Photos:', photos);

            // Simulate API call
            setTimeout(() => {
                alert('Event created successfully!');
                this.reset();
            }, 1500);
        });
    }

    // Handle event card actions
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        const editBtn = card.querySelector('.edit-btn');
        const viewBtn = card.querySelector('.view-btn');

        if (editBtn) {
            editBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                // Here you would handle event editing
                console.log('Edit event:', card.querySelector('h3').textContent);
            });
        }

        if (viewBtn) {
            viewBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                // Here you would handle event viewing
                console.log('View event:', card.querySelector('h3').textContent);
            });
        }
    });

    // Handle logout
    const logoutLink = document.querySelector('a[href="#logout"]');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            // Here you would handle logout
            localStorage.removeItem('termsAccepted');
            window.location.href = 'index.html';
        });
    }

    // Mobile menu toggle
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    if (window.innerWidth <= 768) {
        mainContent.insertBefore(menuToggle, mainContent.firstChild);
        
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }

    // Sidebar Toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }

    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            // Add active class to clicked link
            this.parentElement.classList.add('active');

            // Handle navigation
            if (target === 'create-event.html') {
                window.location.href = target;
            }
        });
    });

    // Event Actions
    const viewButtons = document.querySelectorAll('.btn-view');
    const editButtons = document.querySelectorAll('.btn-edit');
    const acceptButtons = document.querySelectorAll('.btn-accept');
    const rejectButtons = document.querySelectorAll('.btn-reject');

    viewButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const eventId = this.closest('.event-item').dataset.id;
            viewEventDetails(eventId);
        });
    });

    editButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const eventId = this.closest('.event-item').dataset.id;
            editEvent(eventId);
        });
    });

    acceptButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const bookingId = this.closest('.booking-item').dataset.id;
            acceptBooking(bookingId);
        });
    });

    rejectButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const bookingId = this.closest('.booking-item').dataset.id;
            rejectBooking(bookingId);
        });
    });
});

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetSection = this.getAttribute('data-section');
                
                // Update active states
                navLinks.forEach(l => l.parentElement.classList.remove('active'));
                this.parentElement.classList.add('active');
                
                // Show target section
                sections.forEach(section => {
                    section.classList.remove('active');
                    if (section.id === targetSection) {
                        section.classList.add('active');
                    }
                });

                // Update header title
                document.querySelector('.header-left h2').textContent = 
                    this.querySelector('span').textContent;
            }
        });
    });
}

function loadEvents() {
    const events = JSON.parse(localStorage.getItem('createdEvents')) || [];
    const filter = document.getElementById('eventFilter').value;
    const searchTerm = document.getElementById('eventSearch').value.toLowerCase();

    // Filter events
    const filteredEvents = events.filter(event => {
        const matchesFilter = filter === 'all' || getEventStatus(event).toLowerCase() === filter;
        const matchesSearch = event.title.toLowerCase().includes(searchTerm) ||
                            event.description.toLowerCase().includes(searchTerm);
        return matchesFilter && matchesSearch;
    });

    // Display events
    displayEvents(filteredEvents);
}

function displayEvents(events) {
    const grid = document.getElementById('eventsGrid');
    
    if (events.length === 0) {
        grid.innerHTML = `
            <div class="no-events">
                <i class="fas fa-calendar-times"></i>
                <h3>No Events Found</h3>
                <p>Create your first event to get started!</p>
                <button class="btn-primary" onclick="window.location.href='create-event.html'">
                    <i class="fas fa-plus"></i> Create New Event
                </button>
            </div>
        `;
        return;
    }

    grid.innerHTML = events.map(event => `
        <div class="event-card">
            <div class="event-status ${getEventStatus(event).toLowerCase()}">
                ${getEventStatus(event)}
            </div>
            <div class="event-content">
                <h3>${event.title}</h3>
                <div class="event-meta">
                    <span><i class="fas fa-calendar"></i> ${formatDate(event.startDate)}</span>
                    <span><i class="fas fa-users"></i> ${event.maxParticipants} participants</span>
                    <span><i class="fas fa-rupee-sign"></i> ${event.price}</span>
                </div>
                <p class="event-description">${truncateText(event.description, 100)}</p>
                <div class="event-actions">
                    <a href="view-event.html?id=${event.id}" class="btn-view">
                        <i class="fas fa-eye"></i> View Details
                    </a>
                    <button onclick="deleteEvent('${event.id}')" class="btn-delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getEventStatus(event) {
    const now = new Date();
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);

    if (now < startDate) return 'Upcoming';
    if (now > endDate) return 'Past';
    return 'Active';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
}

function deleteEvent(eventId) {
    if (confirm('Are you sure you want to delete this event?')) {
        let events = JSON.parse(localStorage.getItem('createdEvents')) || [];
        events = events.filter(e => e.id !== eventId);
        localStorage.setItem('createdEvents', JSON.stringify(events));
        loadEvents();
    }
}

function initializeEventListeners() {
    // Filter change
    document.getElementById('eventFilter').addEventListener('change', loadEvents);

    // Search input
    document.getElementById('eventSearch').addEventListener('input', loadEvents);

    // Sidebar toggle
    document.getElementById('sidebar-toggle').addEventListener('click', function() {
        document.querySelector('.dashboard-container').classList.toggle('sidebar-collapsed');
    });
}

function viewEventDetails(eventId) {
    const events = JSON.parse(localStorage.getItem('createdEvents')) || [];
    const event = events.find(e => e.id === eventId);
    if (event) {
        // You can implement a modal or redirect to a details page
        alert('Event details view to be implemented');
    }
}

function editEvent(eventId) {
    // Redirect to edit page with event ID
    window.location.href = `create-event.html?edit=${eventId}`;
}

function viewAllEvents() {
    // Switch to events section
    document.querySelector('[data-section="events-section"]').click();
}

// Helper Functions
function acceptBooking(bookingId) {
    console.log('Accept booking:', bookingId);
    showNotification('Booking accepted successfully!', 'success');
}

function rejectBooking(bookingId) {
    console.log('Reject booking:', bookingId);
    showNotification('Booking rejected', 'warning');
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
} 