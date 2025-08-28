// Sample booking data initialization
if (!localStorage.getItem('bookings')) {
    const sampleBookings = [
        {
            id: '1',
            tourTitle: 'Mumbai City Tour',
            status: 'pending',
            bookingDate: '2024-03-20',
            customerName: 'John Doe',
            customerEmail: 'john@example.com',
            customerPhone: '+91 98765 43210',
            numberOfPeople: 2,
            transactionId: 'TXN123456',
            totalAmount: 5000,
            paymentMethod: 'Credit Card',
            paymentDate: '2024-03-19',
            tourLocation: 'Mumbai, Maharashtra',
            tourDate: '2024-03-25',
            tourDuration: 1
        },
        {
            id: '2',
            tourTitle: 'Pune Heritage Walk',
            status: 'confirmed',
            bookingDate: '2024-03-18',
            customerName: 'Jane Smith',
            customerEmail: 'jane@example.com',
            customerPhone: '+91 98765 43211',
            numberOfPeople: 4,
            transactionId: 'TXN123457',
            totalAmount: 8000,
            paymentMethod: 'UPI',
            paymentDate: '2024-03-17',
            tourLocation: 'Pune, Maharashtra',
            tourDate: '2024-03-30',
            tourDuration: 2
        }
    ];
    localStorage.setItem('bookings', JSON.stringify(sampleBookings));
}

// Function to format date for display
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

// Function to create booking card HTML
function createBookingCard(booking) {
    const statusClass = `status-${booking.status.toLowerCase()}`;
    
    return `
        <div class="booking-card" data-id="${booking.id}">
            <div class="booking-header">
                <div class="booking-info">
                    <h3>${booking.tourTitle}</h3>
                    <span class="booking-status ${statusClass}">${booking.status}</span>
                </div>
                <div class="booking-date">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(booking.bookingDate)}</span>
                </div>
            </div>
            
            <div class="booking-details">
                <div class="customer-info">
                    <h4>Customer Details</h4>
                    <div class="info-grid">
                        <div class="info-item">
                            <i class="fas fa-user"></i>
                            <span>${booking.customerName}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-envelope"></i>
                            <span>${booking.customerEmail}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-phone"></i>
                            <span>${booking.customerPhone}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-users"></i>
                            <span>${booking.numberOfPeople} people</span>
                        </div>
                    </div>
                </div>

                <div class="payment-info">
                    <h4>Payment Details</h4>
                    <div class="info-grid">
                        <div class="info-item">
                            <i class="fas fa-receipt"></i>
                            <span>Transaction ID: ${booking.transactionId}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-money-bill-wave"></i>
                            <span>Amount: ${formatCurrency(booking.totalAmount)}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-credit-card"></i>
                            <span>Payment Method: ${booking.paymentMethod}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <span>Payment Date: ${formatDate(booking.paymentDate)}</span>
                        </div>
                    </div>
                </div>

                <div class="tour-details">
                    <h4>Tour Details</h4>
                    <div class="info-grid">
                        <div class="info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${booking.tourLocation}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-calendar-alt"></i>
                            <span>Tour Date: ${formatDate(booking.tourDate)}</span>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <span>Duration: ${booking.tourDuration} days</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="booking-actions">
                ${booking.status === 'pending' ? `
                    <button class="btn-confirm" onclick="updateBookingStatus('${booking.id}', 'confirmed')">
                        <i class="fas fa-check"></i> Confirm Booking
                    </button>
                    <button class="btn-cancel" onclick="updateBookingStatus('${booking.id}', 'cancelled')">
                        <i class="fas fa-times"></i> Cancel Booking
                    </button>
                ` : ''}
                ${booking.status === 'confirmed' ? `
                    <button class="btn-complete" onclick="updateBookingStatus('${booking.id}', 'completed')">
                        <i class="fas fa-flag-checkered"></i> Mark as Completed
                    </button>
                ` : ''}
                <button class="btn-view" onclick="viewBookingDetails('${booking.id}')">
                    <i class="fas fa-eye"></i> View Details
                </button>
            </div>
        </div>
    `;
}

// Function to display bookings
function displayBookings(bookings = null) {
    const bookingsContainer = document.getElementById('bookingsContainer');
    const bookingsToDisplay = bookings || JSON.parse(localStorage.getItem('bookings') || '[]');

    if (bookingsToDisplay.length === 0) {
        bookingsContainer.innerHTML = `
            <div class="no-bookings">
                <i class="fas fa-calendar-times"></i>
                <h3>No Bookings Found</h3>
                <p>There are no bookings for your tours yet.</p>
            </div>
        `;
        return;
    }

    bookingsContainer.innerHTML = bookingsToDisplay.map(booking => createBookingCard(booking)).join('');
}

// Function to filter bookings
function filterBookings() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');

    const filteredBookings = bookings.filter(booking => {
        const matchesSearch = booking.tourTitle.toLowerCase().includes(searchInput) ||
                            booking.customerName.toLowerCase().includes(searchInput) ||
                            booking.customerEmail.toLowerCase().includes(searchInput);
        const matchesStatus = statusFilter === 'all' || booking.status.toLowerCase() === statusFilter;
        return matchesSearch && matchesStatus;
    });

    displayBookings(filteredBookings);
}

// Function to update booking status
function updateBookingStatus(bookingId, newStatus) {
    if (!confirm(`Are you sure you want to ${newStatus} this booking?`)) {
        return;
    }

    let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);

    if (bookingIndex !== -1) {
        bookings[bookingIndex].status = newStatus;
        localStorage.setItem('bookings', JSON.stringify(bookings));
        displayBookings();
    }
}

// Function to view booking details
function viewBookingDetails(bookingId) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const booking = bookings.find(b => b.id === bookingId);

    if (booking) {
        // Create and show a modal with detailed information
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Booking Details</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="detail-section">
                        <h4>Tour Information</h4>
                        <p><strong>Title:</strong> ${booking.tourTitle}</p>
                        <p><strong>Date:</strong> ${formatDate(booking.tourDate)}</p>
                        <p><strong>Location:</strong> ${booking.tourLocation}</p>
                        <p><strong>Duration:</strong> ${booking.tourDuration} days</p>
                    </div>
                    <div class="detail-section">
                        <h4>Customer Information</h4>
                        <p><strong>Name:</strong> ${booking.customerName}</p>
                        <p><strong>Email:</strong> ${booking.customerEmail}</p>
                        <p><strong>Phone:</strong> ${booking.customerPhone}</p>
                        <p><strong>Number of People:</strong> ${booking.numberOfPeople}</p>
                    </div>
                    <div class="detail-section">
                        <h4>Payment Information</h4>
                        <p><strong>Transaction ID:</strong> ${booking.transactionId}</p>
                        <p><strong>Amount:</strong> ${formatCurrency(booking.totalAmount)}</p>
                        <p><strong>Payment Method:</strong> ${booking.paymentMethod}</p>
                        <p><strong>Payment Date:</strong> ${formatDate(booking.paymentDate)}</p>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close modal when clicking the close button or outside the modal
        modal.querySelector('.close-modal').onclick = () => modal.remove();
        modal.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayBookings();

    // Add event listeners for search and filter
    document.getElementById('searchInput').addEventListener('input', filterBookings);
    document.getElementById('statusFilter').addEventListener('change', filterBookings);
}); 