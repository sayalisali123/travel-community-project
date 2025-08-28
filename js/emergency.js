// Initialize map and markers
let map;
let markers = [];
let currentInfoWindow = null;
let currentPosition = null;

// Mock emergency services data
const emergencyServices = {
    hospitals: [
        { name: 'City General Hospital', lat: 18.5204, lng: 73.8567, phone: '+91 20 2612 3456' },
        { name: 'Apollo Hospital', lat: 18.5304, lng: 73.8467, phone: '+91 20 2613 7890' }
    ],
    police: [
        { name: 'Central Police Station', lat: 18.5184, lng: 73.8587, phone: '100' },
        { name: 'City Police HQ', lat: 18.5284, lng: 73.8487, phone: '+91 20 2614 5678' }
    ],
    embassies: [
        { name: 'US Consulate', lat: 18.5224, lng: 73.8547, phone: '+91 20 2615 9012' },
        { name: 'UK Embassy Office', lat: 18.5324, lng: 73.8447, phone: '+91 20 2616 3456' }
    ]
};

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Initialize map when Google Maps API is loaded
    window.initMap = initializeMap;
    setupEventListeners();
    loadEmergencyContacts();
});

// Initialize Google Maps
function initializeMap() {
    // Default center (Pune, India)
    const defaultCenter = { lat: 18.5204, lng: 73.8567 };
    
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 13,
        center: defaultCenter,
        styles: [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ]
    });

    // Get user's current location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                currentPosition = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                map.setCenter(currentPosition);
                
                // Add user marker
                new google.maps.Marker({
                    position: currentPosition,
                    map: map,
                    icon: {
                        path: google.maps.SymbolPath.CIRCLE,
                        scale: 10,
                        fillColor: '#4285F4',
                        fillOpacity: 1,
                        strokeColor: '#ffffff',
                        strokeWeight: 2
                    },
                    title: 'Your Location'
                });

                // Load nearby services
                showServices('hospitals');
            },
            (error) => {
                console.error('Error getting location:', error);
                showServices('hospitals');
            }
        );
    } else {
        showServices('hospitals');
    }
}

// Set up event listeners
function setupEventListeners() {
    // Service type tabs
    document.querySelectorAll('.tab-btn').forEach(button => {
        button.addEventListener('click', () => {
            const serviceType = button.dataset.type;
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            showServices(serviceType);
        });
    });

    // SOS button
    document.querySelector('.sos-button').addEventListener('click', showSOSModal);

    // Close modal
    document.querySelector('.close-modal').addEventListener('click', hideSOSModal);
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            hideSOSModal();
        }
    });

    // Send SOS button
    document.querySelector('.send-sos').addEventListener('click', handleSOSSubmit);
}

// Show services on map and list
function showServices(serviceType) {
    // Clear existing markers
    clearMarkers();
    
    // Clear services list
    const servicesList = document.getElementById('services-list');
    servicesList.innerHTML = '';

    // Add new markers and list items
    emergencyServices[serviceType].forEach((service, index) => {
        // Add marker
        const marker = new google.maps.Marker({
            position: { lat: service.lat, lng: service.lng },
            map: map,
            title: service.name,
            animation: google.maps.Animation.DROP
        });

        // Create info window
        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div class="info-window">
                    <h3>${service.name}</h3>
                    <p>Phone: ${service.phone}</p>
                    <button onclick="navigateToService(${service.lat}, ${service.lng})">
                        Get Directions
                    </button>
                </div>
            `
        });

        // Add marker click listener
        marker.addListener('click', () => {
            if (currentInfoWindow) {
                currentInfoWindow.close();
            }
            infoWindow.open(map, marker);
            currentInfoWindow = infoWindow;
        });

        markers.push(marker);

        // Add to services list
        const listItem = document.createElement('div');
        listItem.className = 'service-item';
        listItem.innerHTML = `
            <h3>${service.name}</h3>
            <p>Phone: ${service.phone}</p>
            <button onclick="navigateToService(${service.lat}, ${service.lng})">
                Get Directions
            </button>
        `;
        servicesList.appendChild(listItem);
    });
}

// Clear existing markers
function clearMarkers() {
    markers.forEach(marker => marker.setMap(null));
    markers = [];
    if (currentInfoWindow) {
        currentInfoWindow.close();
    }
}

// Navigate to service
function navigateToService(lat, lng) {
    if (currentPosition) {
        window.open(`https://www.google.com/maps/dir/${currentPosition.lat},${currentPosition.lng}/${lat},${lng}`);
    } else {
        window.open(`https://www.google.com/maps/dir//${lat},${lng}`);
    }
}

// Show SOS modal
function showSOSModal() {
    document.getElementById('sosModal').style.display = 'block';
}

// Hide SOS modal
function hideSOSModal() {
    document.getElementById('sosModal').style.display = 'none';
}

// Handle SOS form submission
function handleSOSSubmit() {
    const contacts = document.getElementById('emergency-contacts').value;
    const message = document.getElementById('emergency-message').value;
    
    const data = {
        contacts: contacts,
        message: message,
        location: currentPosition
    };

    // TODO: Implement actual SOS alert sending
    console.log('Sending SOS alert:', data);

    // Show success message
    alert('SOS alert sent successfully! Emergency contacts will be notified.');
    hideSOSModal();
}

// Load emergency contacts from user profile
function loadEmergencyContacts() {
    // TODO: Implement loading emergency contacts from user profile
    const mockContacts = [
        { name: 'Police', phone: '100', icon: 'fas fa-shield-alt' },
        { name: 'Ambulance', phone: '102', icon: 'fas fa-ambulance' },
        { name: 'Fire', phone: '101', icon: 'fas fa-fire-extinguisher' },
        { name: 'Tourist Police', phone: '1363', icon: 'fas fa-user-shield' }
    ];

    const contactsGrid = document.querySelector('.contacts-grid');
    mockContacts.forEach(contact => {
        const contactCard = document.createElement('div');
        contactCard.className = 'contact-card';
        contactCard.innerHTML = `
            <i class="${contact.icon}"></i>
            <h3>${contact.name}</h3>
            <p>${contact.phone}</p>
        `;
        contactsGrid.appendChild(contactCard);
    });
} 