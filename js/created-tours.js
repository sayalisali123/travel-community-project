// Get the tours list container
const toursList = document.querySelector('.tours-list');
const searchInput = document.querySelector('.search-box input');
const filterSelect = document.getElementById('tourFilter');

// Function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-IN', options);
}

// Function to determine tour status
function getTourStatus(tourDate) {
    const today = new Date();
    const tourDateTime = new Date(tourDate);
    
    if (tourDateTime < today) {
        return 'completed';
    } else if (tourDateTime.toDateString() === today.toDateString()) {
        return 'ongoing';
    } else {
        return 'upcoming';
    }
}

// Function to create tour card HTML
function createTourCard(tour) {
    const status = getTourStatus(tour.date);
    return `
        <div class="tour-detail-card">
            <div class="tour-header">
                <img src="images/event-placeholder.jpg" alt="Tour Image" class="tour-image">
                <div class="tour-status ${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</div>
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
                    <button class="btn-edit" onclick="editTour('${tour.title}')">
                        <i class="fas fa-edit"></i>
                        Edit Tour
                    </button>
                    <button class="btn-delete" onclick="deleteTour('${tour.title}')">
                        <i class="fas fa-trash"></i>
                        Delete Tour
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Function to display tours
function displayTours(tours) {
    if (tours.length === 0) {
        toursList.innerHTML = `
            <div class="no-tours">
                <i class="fas fa-calendar-times"></i>
                <h3>No Tours Found</h3>
                <p>You haven't created any tours yet.</p>
                <a href="create-tour.html" class="btn-primary">
                    <i class="fas fa-plus"></i>
                    Create New Tour
                </a>
            </div>
        `;
        return;
    }

    toursList.innerHTML = tours.map(tour => createTourCard(tour)).join('');
}

// Function to filter tours
function filterTours() {
    const searchTerm = searchInput.value.toLowerCase();
    const filterValue = filterSelect.value;
    
    let tours = JSON.parse(localStorage.getItem('tours') || '[]');
    
    // Apply search filter
    if (searchTerm) {
        tours = tours.filter(tour => 
            tour.title.toLowerCase().includes(searchTerm) ||
            tour.location.toLowerCase().includes(searchTerm) ||
            tour.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply status filter
    if (filterValue !== 'all') {
        tours = tours.filter(tour => getTourStatus(tour.date) === filterValue);
    }
    
    displayTours(tours);
}

// Function to delete tour
function deleteTour(tourTitle) {
    if (confirm('Are you sure you want to delete this tour?')) {
        let tours = JSON.parse(localStorage.getItem('tours') || '[]');
        tours = tours.filter(tour => tour.title !== tourTitle);
        localStorage.setItem('tours', JSON.stringify(tours));
        filterTours(); // Refresh the display
    }
}

// Function to edit tour
function editTour(tourTitle) {
    // Store the tour title to edit in localStorage
    localStorage.setItem('tourToEdit', tourTitle);
    // Redirect to the edit page
    window.location.href = 'edit-tour.html';
}

// Add event listeners
searchInput.addEventListener('input', filterTours);
filterSelect.addEventListener('change', filterTours);

// Initial load
filterTours(); 