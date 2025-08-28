// Function to toggle between different forms
function toggleForm(formId) {
    // Hide all forms
    document.querySelectorAll('.form-container').forEach(form => {
        form.classList.add('hidden');
    });
    
    // Show the selected form
    document.getElementById(formId).classList.remove('hidden');
}

// Handle Sign In form submission
function handleSignIn(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelector('input[type="password"]').value;
    
    // Here you would typically make an API call to verify credentials
    console.log('Sign In attempt:', { email, password });
    
    // Always redirect to Aadhar verification after login
    window.location.href = 'aadhar-verification.html';
    return false;
}

// Handle Sign Up form submission
function handleSignUp(event) {
    event.preventDefault();
    
    const termsCheckbox = document.getElementById('termsCheckbox');
    if (!termsCheckbox.checked) {
        alert('Please accept the Terms and Conditions first!');
        return false;
    }
    
    const name = event.target.querySelector('input[type="text"]').value;
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = event.target.querySelectorAll('input[type="password"]')[1].value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return false;
    }
    
    // Here you would typically make an API call to create account
    console.log('Sign Up attempt:', { name, email, password });
    
    // Store terms acceptance
    localStorage.setItem('termsAccepted', 'true');
    
    // Always redirect to Aadhar verification after signup
    window.location.href = 'aadhar-verification.html';
    return false;
}

// Handle Forgot Password form submission
function handleForgotPassword(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Here you would typically make an API call to send reset link
    console.log('Password reset requested for:', email);
    
    alert('Password reset link has been sent to your email!');
    toggleForm('signInForm');
    return false;
}

// Add input validation
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        if (this.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(this.value)) {
                this.setCustomValidity('Please enter a valid email address');
            } else {
                this.setCustomValidity('');
            }
        }
        
        if (this.type === 'password') {
            if (this.value.length < 8) {
                this.setCustomValidity('Password must be at least 8 characters long');
            } else {
                this.setCustomValidity('');
            }
        }
    });
});

// Check terms acceptance on page load
document.addEventListener('DOMContentLoaded', function() {
    const termsAccepted = localStorage.getItem('termsAccepted');
    if (termsAccepted !== 'true') {
        window.location.href = 'traveler-terms.html';
    }
}); 