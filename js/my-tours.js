// Get the tours list container
const toursList = document.querySelector('.tours-list');
const searchInput = document.querySelector('.search-box input');
const filterSelect = document.getElementById('tourFilter');

// Function to format date for display
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Function to get tour status based on date
function getTourStatus(date) {
    const tourDate = new Date(date);
    const today = new Date();
    const diffTime = tourDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'completed';
    if (diffDays === 0) return 'ongoing';
    return 'upcoming';
}

// Function to create tour card HTML
function createTourCard(tour) {
    const status = getTourStatus(tour.date);
    const statusClass = status === 'upcoming' ? 'status-upcoming' : 
                       status === 'ongoing' ? 'status-ongoing' : 'status-completed';
    
    return `
        <div class="tour-detail-card" data-id="${tour.id}">
            <div class="tour-header">
                <img src="images/event-placeholder.jpg" alt="Tour Image" class="tour-image">
                <div class="tour-status ${statusClass}">${status}</div>
            </div>
            <div class="tour-info">
                <h3>${tour.title}</h3>
                <div class="tour-meta-grid">
                    <div class="meta-item">
                        <i class="fas fa-calendar"></i>
                        <span>Date: ${formatDate(tour.date)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-clock"></i>
                        <span>Duration: ${tour.duration} Days</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>Location: ${tour.location}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-users"></i>
                        <span>Capacity: ${tour.capacity} people</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-rupee-sign"></i>
                        <span>Price: ₹${tour.price} per person</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-bookmark"></i>
                        <span>Category: ${tour.category}</span>
                    </div>
                </div>
                <div class="tour-description">
                    <h4>Description</h4>
                    <p>${tour.description}</p>
                </div>
                <div class="tour-itinerary">
                    <h4>Itinerary</h4>
                    ${Object.entries(tour.itinerary).map(([day, details]) => `
                        <div class="itinerary-day">
                            <h5>${day.charAt(0).toUpperCase() + day.slice(1)}</h5>
                            <p>${details}</p>
                        </div>
                    `).join('')}
                </div>
                <div class="tour-actions">
                    <button class="btn-edit" onclick="editTour('${tour.id}')">
                        <i class="fas fa-edit"></i>
                        Edit Tour
                    </button>
                    <button class="btn-delete" onclick="deleteTour('${tour.id}')">
                        <i class="fas fa-trash"></i>
                        Delete Tour
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Function to display tours
function displayTours(tours = null) {
    const toursContainer = document.getElementById('toursContainer');
    const toursToDisplay = tours || JSON.parse(localStorage.getItem('tours') || '[]');

    if (toursToDisplay.length === 0) {
        toursContainer.innerHTML = `
            <div class="no-tours">
                <i class="fas fa-calendar-times"></i>
                <h3>No Tours Found</h3>
                <p>You haven't created any tours yet.</p>
                <a href="create-tour.html" class="btn-primary">
                    <i class="fas fa-plus"></i> Create New Tour
                </a>
            </div>
        `;
        return;
    }

    toursContainer.innerHTML = toursToDisplay.map(tour => createTourCard(tour)).join('');
}

// Function to filter tours
function filterTours() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    const tours = JSON.parse(localStorage.getItem('tours') || '[]');

    const filteredTours = tours.filter(tour => {
        const matchesSearch = tour.title.toLowerCase().includes(searchInput) ||
                            tour.location.toLowerCase().includes(searchInput) ||
                            tour.description.toLowerCase().includes(searchInput);
        const matchesStatus = statusFilter === 'all' || getTourStatus(tour.date) === statusFilter;
        return matchesSearch && matchesStatus;
    });

    displayTours(filteredTours);
}

// Function to delete tour
function deleteTour(tourId) {
    if (confirm('Are you sure you want to delete this tour?')) {
        let tours = JSON.parse(localStorage.getItem('tours') || '[]');
        tours = tours.filter(tour => tour.id !== tourId);
        localStorage.setItem('tours', JSON.stringify(tours));
        displayTours();
    }
}

// Function to edit tour
function editTour(tourId) {
    const tours = JSON.parse(localStorage.getItem('tours') || '[]');
    const tour = tours.find(t => t.id === tourId);
    
    if (tour) {
        localStorage.setItem('editingTour', JSON.stringify(tour));
        window.location.href = 'create-tour.html';
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayTours();

    // Add event listeners for search and filter
    document.getElementById('searchInput').addEventListener('input', filterTours);
    document.getElementById('statusFilter').addEventListener('change', filterTours);
}); 