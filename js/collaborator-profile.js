// Function to load profile data
function loadProfileData() {
    // Get profile data from localStorage
    const profileData = JSON.parse(localStorage.getItem('collaboratorProfile')) || {
        fullName: 'John Doe',
        email: 'john@example.com',
        phone: '+91 98765 43210',
        location: 'Mumbai, Maharashtra',
        agencyName: 'Travel Adventures',
        registrationNumber: 'REG123456',
        gstNumber: 'GST123456789',
        establishedYear: '2020',
        businessType: 'Tour Operator',
        specialization: 'Adventure Tours, Heritage Tours',
        languages: 'English, Hindi, Marathi',
        operatingAreas: 'Maharashtra, Goa'
    };

    // Update profile display
    document.getElementById('fullName').textContent = profileData.fullName;
    document.getElementById('email').textContent = profileData.email;
    document.getElementById('phone').textContent = profileData.phone;
    document.getElementById('location').textContent = profileData.location;
    document.getElementById('agencyName').textContent = profileData.agencyName;
    document.getElementById('agencyNameDetail').textContent = profileData.agencyName;
    document.getElementById('registrationNumber').textContent = profileData.registrationNumber;
    document.getElementById('gstNumber').textContent = profileData.gstNumber;
    document.getElementById('establishedYear').textContent = profileData.establishedYear;
    document.getElementById('businessType').textContent = profileData.businessType;
    document.getElementById('specialization').textContent = profileData.specialization;
    document.getElementById('languages').textContent = profileData.languages;
    document.getElementById('operatingAreas').textContent = profileData.operatingAreas;

    // Update agency type
    document.getElementById('agencyType').textContent = profileData.businessType;
}

// Function to open edit modal
function openEditModal() {
    const modal = document.getElementById('editProfileModal');
    const profileData = JSON.parse(localStorage.getItem('collaboratorProfile')) || {};

    // Populate form fields with current data
    document.getElementById('editFullName').value = profileData.fullName || '';
    document.getElementById('editEmail').value = profileData.email || '';
    document.getElementById('editPhone').value = profileData.phone || '';
    document.getElementById('editLocation').value = profileData.location || '';
    document.getElementById('editAgencyName').value = profileData.agencyName || '';
    document.getElementById('editRegistrationNumber').value = profileData.registrationNumber || '';
    document.getElementById('editGstNumber').value = profileData.gstNumber || '';
    document.getElementById('editEstablishedYear').value = profileData.establishedYear || '';
    document.getElementById('editBusinessType').value = profileData.businessType || 'Tour Operator';
    document.getElementById('editSpecialization').value = profileData.specialization || '';
    document.getElementById('editLanguages').value = profileData.languages || '';
    document.getElementById('editOperatingAreas').value = profileData.operatingAreas || '';

    modal.style.display = 'flex';
}

// Function to close edit modal
function closeEditModal() {
    const modal = document.getElementById('editProfileModal');
    modal.style.display = 'none';
}

// Function to handle profile picture change
function handleProfilePictureChange() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('profilePicture').src = e.target.result;
                // Save the image data to localStorage
                localStorage.setItem('profilePicture', e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };
    
    input.click();
}

// Function to handle form submission
function handleFormSubmit(e) {
    e.preventDefault();

    // Get form data
    const formData = {
        fullName: document.getElementById('editFullName').value,
        email: document.getElementById('editEmail').value,
        phone: document.getElementById('editPhone').value,
        location: document.getElementById('editLocation').value,
        agencyName: document.getElementById('editAgencyName').value,
        registrationNumber: document.getElementById('editRegistrationNumber').value,
        gstNumber: document.getElementById('editGstNumber').value,
        establishedYear: document.getElementById('editEstablishedYear').value,
        businessType: document.getElementById('editBusinessType').value,
        specialization: document.getElementById('editSpecialization').value,
        languages: document.getElementById('editLanguages').value,
        operatingAreas: document.getElementById('editOperatingAreas').value
    };

    // Save to localStorage
    localStorage.setItem('collaboratorProfile', JSON.stringify(formData));

    // Update display
    loadProfileData();

    // Close modal
    closeEditModal();

    // Show success message
    alert('Profile updated successfully!');
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load profile data
    loadProfileData();

    // Load profile picture if exists
    const savedPicture = localStorage.getItem('profilePicture');
    if (savedPicture) {
        document.getElementById('profilePicture').src = savedPicture;
    }

    // Add event listeners
    document.getElementById('editProfileBtn').addEventListener('click', openEditModal);
    document.getElementById('changePhotoBtn').addEventListener('click', handleProfilePictureChange);
    document.getElementById('editProfileForm').addEventListener('submit', handleFormSubmit);

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('editProfileModal');
        if (e.target === modal) {
            closeEditModal();
        }
    });

    // Close modal when clicking close button
    document.querySelector('.close-modal').addEventListener('click', closeEditModal);

    // Handle sidebar toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
}); 