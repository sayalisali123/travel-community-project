document.addEventListener('DOMContentLoaded', function() {
    // Get event ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('id');

    // Load agency name
    const agencyName = localStorage.getItem('registeredAgency');
    document.getElementById('agencyName').textContent = agencyName || 'Agency Name';

    // Load event details
    loadEventDetails(eventId);

    // Initialize event listeners
    initializeEventListeners();
});

function loadEventDetails(eventId) {
    // Get events from localStorage
    const events = JSON.parse(localStorage.getItem('createdEvents')) || [];
    const event = events.find(e => e.id === eventId);

    if (!event) {
        showError('Event not found');
        return;
    }

    // Update page title
    document.getElementById('eventTitle').textContent = event.title;

    // Set event status
    const status = getEventStatus(event);
    const statusElement = document.getElementById('eventStatus');
    statusElement.textContent = status;
    statusElement.className = `event-status ${status.toLowerCase()}`;

    // Update event information
    document.getElementById('eventDate').textContent = formatDate(event.startDate);
    document.getElementById('eventTime').textContent = event.startTime;
    document.getElementById('maxParticipants').textContent = `${event.maxParticipants} participants`;
    document.getElementById('eventPrice').textContent = `₹${event.price}`;
    document.getElementById('eventDescription').textContent = event.description;

    // Load itinerary
    loadItinerary(event.itinerary);

    // Load other details
    document.getElementById('offersContent').innerHTML = formatOffers(event);
    document.getElementById('guidelinesContent').innerHTML = formatList(event.guidelines);
    document.getElementById('requirementsContent').innerHTML = formatList(event.requirements);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function getEventStatus(event) {
    const now = new Date();
    const startDate = new Date(event.startDate);
    const endDate = new Date(event.endDate);

    if (now < startDate) return 'Upcoming';
    if (now > endDate) return 'Past';
    return 'Active';
}

function loadItinerary(itinerary) {
    const container = document.getElementById('itineraryContainer');
    if (!itinerary || !itinerary.length) {
        container.innerHTML = '<p>No itinerary available</p>';
        return;
    }

    const html = itinerary.map(day => `
        <div class="itinerary-day">
            <h4>Day ${day.dayNumber}: ${day.title}</h4>
            <p>${day.activities}</p>
            ${formatMeals(day.meals)}
        </div>
    `).join('');

    container.innerHTML = html;
}

function formatMeals(meals) {
    if (!meals || !meals.length) return '';
    
    return `
        <div class="meal-tags">
            ${meals.map(meal => `
                <span class="meal-tag">
                    <i class="fas fa-utensils"></i> ${meal}
                </span>
            `).join('')}
        </div>
    `;
}

function formatOffers(event) {
    let html = `<p>${event.offers}</p>`;
    
    if (event.earlyBirdDiscount) {
        html += `
            <div class="early-bird">
                <h4>Early Bird Discount</h4>
                <p>Get ${event.earlyBirdDiscount}% off until ${formatDate(event.earlyBirdEndDate)}</p>
            </div>
        `;
    }
    
    return html;
}

function formatList(text) {
    if (!text) return '<p>No information available</p>';
    return text.split('\n').map(item => `<p>${item}</p>`).join('');
}

function initializeEventListeners() {
    // Edit button
    document.getElementById('editEventBtn').addEventListener('click', function() {
        const eventId = new URLSearchParams(window.location.search).get('id');
        window.location.href = `edit-event.html?id=${eventId}`;
    });

    // Delete button
    document.getElementById('deleteEventBtn').addEventListener('click', function() {
        if (confirm('Are you sure you want to delete this event?')) {
            deleteEvent();
        }
    });

    // Sidebar toggle
    document.getElementById('sidebar-toggle').addEventListener('click', function() {
        document.querySelector('.dashboard-container').classList.toggle('sidebar-collapsed');
    });
}

function deleteEvent() {
    const eventId = new URLSearchParams(window.location.search).get('id');
    let events = JSON.parse(localStorage.getItem('createdEvents')) || [];
    events = events.filter(e => e.id !== eventId);
    localStorage.setItem('createdEvents', JSON.stringify(events));
    
    // Show success message and redirect
    alert('Event deleted successfully');
    window.location.href = 'collaborator-dashboard.html';
}

function showError(message) {
    const container = document.querySelector('.event-details-container');
    container.innerHTML = `
        <div class="error-message">
            <i class="fas fa-exclamation-circle"></i>
            <h3>Error</h3>
            <p>${message}</p>
            <button class="action-btn btn-back" onclick="window.location.href='collaborator-dashboard.html'">
                <i class="fas fa-arrow-left"></i> Back to Dashboard
            </button>
        </div>
    `;
} 