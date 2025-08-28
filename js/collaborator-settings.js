// Load saved settings when the page loads
document.addEventListener('DOMContentLoaded', function() {
    loadSettings();
    setupPasswordToggles();
    setupSidebarToggle();
});

// Function to load saved settings
function loadSettings() {
    // Load notification preferences
    const notificationSettings = JSON.parse(localStorage.getItem('notificationSettings')) || {
        emailNotifications: true,
        bookingNotifications: true,
        paymentNotifications: true,
        tourUpdates: true
    };
    document.getElementById('emailNotifications').checked = notificationSettings.emailNotifications;
    document.getElementById('bookingNotifications').checked = notificationSettings.bookingNotifications;
    document.getElementById('paymentNotifications').checked = notificationSettings.paymentNotifications;
    document.getElementById('tourUpdates').checked = notificationSettings.tourUpdates;

    // Load payment settings
    const paymentSettings = JSON.parse(localStorage.getItem('paymentSettings')) || {};
    document.getElementById('bankAccount').value = paymentSettings.bankAccount || '';
    document.getElementById('ifscCode').value = paymentSettings.ifscCode || '';
    document.getElementById('accountHolder').value = paymentSettings.accountHolder || '';
    document.getElementById('paymentFrequency').value = paymentSettings.paymentFrequency || 'monthly';

    // Load privacy settings
    const privacySettings = JSON.parse(localStorage.getItem('privacySettings')) || {
        profileVisibility: true,
        showContactInfo: true,
        showReviews: true
    };
    document.getElementById('profileVisibility').checked = privacySettings.profileVisibility;
    document.getElementById('showContactInfo').checked = privacySettings.showContactInfo;
    document.getElementById('showReviews').checked = privacySettings.showReviews;

    // Load language settings
    const languageSettings = JSON.parse(localStorage.getItem('languageSettings')) || {
        preferredLanguage: 'en',
        timeZone: 'IST',
        dateFormat: 'DD/MM/YYYY'
    };
    document.getElementById('preferredLanguage').value = languageSettings.preferredLanguage;
    document.getElementById('timeZone').value = languageSettings.timeZone;
    document.getElementById('dateFormat').value = languageSettings.dateFormat;
}

// Function to setup password toggle visibility
function setupPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    });
}

// Function to setup sidebar toggle
function setupSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
}

// Password Form Handler
document.getElementById('passwordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Basic validation
    if (newPassword !== confirmPassword) {
        alert('New passwords do not match!');
        return;
    }

    if (newPassword.length < 8) {
        alert('Password must be at least 8 characters long!');
        return;
    }

    // Here you would typically make an API call to update the password
    // For now, we'll just show a success message
    alert('Password updated successfully!');
    this.reset();
});

// Notification Settings Handler
document.getElementById('notificationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const settings = {
        emailNotifications: document.getElementById('emailNotifications').checked,
        bookingNotifications: document.getElementById('bookingNotifications').checked,
        paymentNotifications: document.getElementById('paymentNotifications').checked,
        tourUpdates: document.getElementById('tourUpdates').checked
    };

    localStorage.setItem('notificationSettings', JSON.stringify(settings));
    alert('Notification preferences updated successfully!');
});

// Payment Settings Handler
document.getElementById('paymentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const settings = {
        bankAccount: document.getElementById('bankAccount').value,
        ifscCode: document.getElementById('ifscCode').value,
        accountHolder: document.getElementById('accountHolder').value,
        paymentFrequency: document.getElementById('paymentFrequency').value
    };

    // Basic validation
    if (!settings.bankAccount || !settings.ifscCode || !settings.accountHolder) {
        alert('Please fill in all payment details!');
        return;
    }

    localStorage.setItem('paymentSettings', JSON.stringify(settings));
    alert('Payment settings updated successfully!');
});

// Privacy Settings Handler
document.getElementById('privacyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const settings = {
        profileVisibility: document.getElementById('profileVisibility').checked,
        showContactInfo: document.getElementById('showContactInfo').checked,
        showReviews: document.getElementById('showReviews').checked
    };

    localStorage.setItem('privacySettings', JSON.stringify(settings));
    alert('Privacy settings updated successfully!');
});

// Language Settings Handler
document.getElementById('languageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const settings = {
        preferredLanguage: document.getElementById('preferredLanguage').value,
        timeZone: document.getElementById('timeZone').value,
        dateFormat: document.getElementById('dateFormat').value
    };

    localStorage.setItem('languageSettings', JSON.stringify(settings));
    alert('Language settings updated successfully!');
}); 