// My Trips Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM Content Loaded");
    
    // Initialize the page
    initializePage();
    
    // Set up event listeners
    setupEventListeners();
});

// Initialize the page
function initializePage() {
    console.log("Initializing My Trips page");
    
    // Load and display trips
    loadTrips();
}

// Set up event listeners
function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(button => {
        button.addEventListener('click', () => {
            const tab = button.getAttribute('data-tab');
            
            // Update active tab
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Display trips for selected tab
            displayTrips(tab);
        });
    });
    
    // Create trip button
    const createTripBtn = document.querySelector('.create-trip-btn');
    if (createTripBtn) {
        createTripBtn.addEventListener('click', () => {
            window.location.href = 'create-trip.html';
        });
    }
    
    // Trip action buttons (view, edit, cancel)
    document.addEventListener('click', function(e) {
        // View trip details
        if (e.target.classList.contains('view-trip-btn')) {
            const tripId = e.target.getAttribute('data-trip-id');
            viewTripDetails(tripId);
        }
        
        // Edit trip
        if (e.target.classList.contains('edit-trip-btn')) {
            const tripId = e.target.getAttribute('data-trip-id');
            editTrip(tripId);
        }
        
        // Cancel trip
        if (e.target.classList.contains('cancel-trip-btn')) {
            const tripId = e.target.getAttribute('data-trip-id');
            if (confirm('Are you sure you want to cancel this trip?')) {
                cancelTrip(tripId);
            }
        }
    });
}

// Load trips from localStorage or use mock data
function loadTrips() {
    console.log("Loading trips...");
    
    // Always use mock data for demonstration
    const trips = getMockTrips();
    
    // Save mock trips to localStorage
    localStorage.setItem('userTrips', JSON.stringify(trips));
    
    console.log("Loaded trips:", trips);
    
    // Display trips immediately
    document.querySelector('[data-tab="upcoming"]').classList.add('active');
    displayTrips('upcoming');
}

// Get mock trips data
function getMockTrips() {
    const currentDate = new Date();
    const oneMonthFromNow = new Date();
    oneMonthFromNow.setMonth(oneMonthFromNow.getMonth() + 1);
    
    const twoMonthsAgo = new Date();
    twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);

    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    
    return [
        {
            id: 'trip1',
            title: 'Weekend Getaway to Lonavala',
            destination: 'Lonavala, Maharashtra',
            startDate: oneMonthFromNow.toISOString().split('T')[0],
            endDate: new Date(oneMonthFromNow.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'upcoming',
            participants: 3,
            itinerary: 'Day 1: Arrival and local sightseeing\nDay 2: Trekking and adventure activities\nDay 3: Relaxation and departure'
        },
        {
            id: 'trip2',
            title: 'Beach Vacation in Goa',
            destination: 'Goa, India',
            startDate: new Date(oneMonthFromNow.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            endDate: new Date(oneMonthFromNow.getTime() + 37 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'upcoming',
            participants: 5,
            itinerary: 'Day 1: Beach hopping\nDay 2: Water sports\nDay 3: Cultural tour\nDay 4: Relaxation\nDay 5: Adventure activities\nDay 6: Shopping\nDay 7: Departure'
        },
        {
            id: 'trip3',
            title: 'Historical Tour of Delhi',
            destination: 'Delhi, India',
            startDate: twoMonthsAgo.toISOString().split('T')[0],
            endDate: new Date(twoMonthsAgo.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'completed',
            participants: 2,
            itinerary: 'Day 1: Red Fort and Jama Masjid\nDay 2: Qutub Minar and Humayun\'s Tomb\nDay 3: India Gate and museums\nDay 4: Old Delhi exploration'
        },
        {
            id: 'trip4',
            title: 'Trekking in Manali',
            destination: 'Manali, Himachal Pradesh',
            startDate: nextWeek.toISOString().split('T')[0],
            endDate: new Date(nextWeek.getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'upcoming',
            participants: 4,
            itinerary: 'Day 1: Arrival and acclimatization\nDay 2: Local sightseeing and preparation\nDay 3: Begin trek to Bhrigu Lake\nDay 4: Continue trek and camping\nDay 5: Return trek and departure'
        },
        {
            id: 'trip5',
            title: 'Wildlife Safari at Ranthambore',
            destination: 'Ranthambore, Rajasthan',
            startDate: yesterday.toISOString().split('T')[0],
            endDate: new Date(yesterday.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'ongoing',
            participants: 6,
            itinerary: 'Day 1: Arrival and evening safari\nDay 2: Morning and evening safari\nDay 3: Final morning safari and departure'
        },
        {
            id: 'trip6',
            title: 'Backpacking in Kerala',
            destination: 'Kerala, India',
            startDate: twoMonthsAgo.toISOString().split('T')[0],
            endDate: new Date(twoMonthsAgo.getTime() + 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'completed',
            participants: 2,
            itinerary: 'Day 1: Arrive in Kochi\nDay 2: Fort Kochi exploration\nDay 3-4: Munnar tea plantations\nDay 5-6: Alleppey houseboat\nDay 7: Varkala beach\nDay 8: Return from Trivandrum'
        },
        {
            id: 'trip7',
            title: 'City Break in Mumbai',
            destination: 'Mumbai, Maharashtra',
            startDate: currentDate.toISOString().split('T')[0],
            endDate: new Date(currentDate.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'ongoing',
            participants: 3,
            itinerary: 'Day 1: Gateway of India and Colaba\nDay 2: Bandra and Juhu Beach\nDay 3: Local markets and departure'
        },
        {
            id: 'trip8',
            title: 'Temple Tour in Varanasi',
            destination: 'Varanasi, Uttar Pradesh',
            startDate: new Date(oneMonthFromNow.getTime() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            endDate: new Date(oneMonthFromNow.getTime() + 18 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'upcoming',
            participants: 4,
            itinerary: 'Day 1: Arrival and evening Ganga Aarti\nDay 2: Morning boat ride and temple visits\nDay 3: Sarnath excursion\nDay 4: Final morning boat ride and departure'
        }
    ];
}

// Display trips based on selected tab
function displayTrips(tab) {
    console.log("Displaying trips for tab:", tab);
    
    // Get trips from localStorage
    const trips = JSON.parse(localStorage.getItem('userTrips')) || [];
    
    // Filter trips based on status
    const filteredTrips = trips.filter(trip => trip.status === tab);
    
    // Get trips container
    const tripsContainer = document.getElementById('trips-container');
    if (!tripsContainer) {
        console.error("Trips container not found");
        return;
    }
    
    // Clear trips container
    tripsContainer.innerHTML = '';
    
    // If no trips found, display message
    if (filteredTrips.length === 0) {
        tripsContainer.innerHTML = `
            <div class="no-trips-message">
                <i class="fas fa-suitcase"></i>
                <h3>No ${tab} trips found</h3>
                <p>${tab === 'upcoming' ? 'Start planning your next adventure!' : 'Your completed trips will appear here.'}</p>
                ${tab === 'upcoming' ? '<button class="create-trip-btn"><i class="fas fa-plus"></i> Create New Trip</button>' : ''}
            </div>
        `;
        return;
    }
    
    // Display trips
    filteredTrips.forEach(trip => {
        const tripCard = document.createElement('div');
        tripCard.className = 'trip-card';
        
        // Get itinerary summary (first line of itinerary)
        const itinerarySummary = trip.itinerary.split('\n')[0];
        
        tripCard.innerHTML = `
            <div class="trip-header">
                <h3>${trip.title}</h3>
                <span class="trip-status ${trip.status}">${trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}</span>
            </div>
            <div class="trip-details">
                <p><i class="fas fa-map-marker-alt"></i> ${trip.destination}</p>
                <p><i class="fas fa-calendar-alt"></i> ${formatDate(trip.startDate)} - ${formatDate(trip.endDate)}</p>
                <p><i class="fas fa-users"></i> ${trip.participants} participants</p>
                <p><i class="fas fa-list"></i> ${itinerarySummary}</p>
            </div>
            <div class="trip-actions">
                <button class="view-trip-btn" data-trip-id="${trip.id}">
                    <i class="fas fa-eye"></i> View Itinerary
                </button>
                ${trip.status !== 'completed' ? `
                    <button class="cancel-trip-btn" data-trip-id="${trip.id}">
                        <i class="fas fa-times"></i> Cancel
                    </button>
                ` : ''}
            </div>
        `;
        tripsContainer.appendChild(tripCard);
    });
}

// Format date for display
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// View trip details
function viewTripDetails(tripId) {
    console.log("Viewing trip details for:", tripId);
    
    // Get trip from localStorage
    const trips = JSON.parse(localStorage.getItem('userTrips')) || [];
    const trip = trips.find(t => t.id === tripId);
    
    if (!trip) {
        console.error("Trip not found:", tripId);
        return;
    }
    
    // Redirect to trip details page
    window.location.href = `trip-details.html?id=${tripId}`;
}

// Edit trip
function editTrip(tripId) {
    console.log("Editing trip:", tripId);
    
    // Redirect to edit trip page
    window.location.href = `edit-trip.html?id=${tripId}`;
}

// Cancel trip
function cancelTrip(tripId) {
    console.log("Cancelling trip:", tripId);
    
    // Get trips from localStorage
    const trips = JSON.parse(localStorage.getItem('userTrips')) || [];
    const tripIndex = trips.findIndex(t => t.id === tripId);
    
    if (tripIndex === -1) {
        console.error("Trip not found:", tripId);
        return;
    }
    
    // Update trip status to completed
    trips[tripIndex].status = 'completed';
    
    // Save updated trips to localStorage
    localStorage.setItem('userTrips', JSON.stringify(trips));
    
    // Refresh the display
    displayTrips('upcoming');
    displayTrips('completed');
    
    // Show success message
    alert('Trip has been cancelled successfully.');
} 