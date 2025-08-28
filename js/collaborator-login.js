// Function to toggle between forms
function toggleForm(formId) {
    // Hide all forms
    document.querySelectorAll('.form-container').forEach(form => {
        form.classList.add('hidden');
    });
    
    // Show the selected form
    document.getElementById(formId).classList.remove('hidden');
}

// Handle Sign In
function handleSignIn(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelector('input[type="password"]').value;

    // Here you would typically make an API call to verify credentials
    console.log('Signing in with:', { email, password });

    // For demonstration, redirect to dashboard after 1 second
    setTimeout(() => {
        window.location.href = 'collaborator-dashboard.html';
    }, 1000);

    return false;
}

// Handle Sign Up
function handleSignUp(event) {
    event.preventDefault();
    const formData = {
        fullName: event.target.querySelector('input[placeholder="Full Name"]').value,
        agencyName: event.target.querySelector('input[placeholder="Agency/Company Name"]').value,
        email: event.target.querySelector('input[placeholder="Email"]').value,
        phone: event.target.querySelector('input[placeholder="Phone Number"]').value,
        password: event.target.querySelectorAll('input[type="password"]')[0].value,
        confirmPassword: event.target.querySelectorAll('input[type="password"]')[1].value
    };

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match!');
        return false;
    }

    // Here you would typically make an API call to register the user
    console.log('Signing up with:', formData);

    // For demonstration, show success message and redirect to sign in
    setTimeout(() => {
        alert('Registration successful! Please sign in.');
        toggleForm('signInForm');
    }, 1000);

    return false;
}

// Handle Forgot Password
function handleForgotPassword(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;

    // Here you would typically make an API call to send reset password email
    console.log('Sending reset link to:', email);

    // For demonstration, show success message and redirect to sign in
    setTimeout(() => {
        alert('Password reset link has been sent to your email!');
        toggleForm('signInForm');
    }, 1000);

    return false;
}

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const loginError = document.getElementById('loginError');
    const togglePassword = document.querySelector('.toggle-password');

    // Toggle password visibility
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });

    // Clear error messages when input changes
    emailInput.addEventListener('input', function() {
        emailError.textContent = '';
        loginError.textContent = '';
        emailInput.classList.remove('error');
    });

    passwordInput.addEventListener('input', function() {
        passwordError.textContent = '';
        loginError.textContent = '';
        passwordInput.classList.remove('error');
    });

    // Form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset error messages
        emailError.textContent = '';
        passwordError.textContent = '';
        loginError.textContent = '';
        emailInput.classList.remove('error');
        passwordInput.classList.remove('error');

        // Get form values
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        const remember = document.querySelector('input[name="remember"]').checked;

        // Validate email
        if (!email) {
            emailError.textContent = 'Email is required';
            emailInput.classList.add('error');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            emailError.textContent = 'Please enter a valid email address';
            emailInput.classList.add('error');
            return;
        }

        // Validate password
        if (!password) {
            passwordError.textContent = 'Password is required';
            passwordInput.classList.add('error');
            return;
        }

        // Validate password length
        if (password.length < 8) {
            passwordError.textContent = 'Password must be at least 8 characters long';
            passwordInput.classList.add('error');
            return;
        }

        // Attempt login
        handleLogin(email, password, remember);
    });

    function handleLogin(email, password, remember) {
        // Show loading state
        const loginBtn = loginForm.querySelector('.login-btn');
        const originalBtnText = loginBtn.textContent;
        loginBtn.textContent = 'Logging in...';
        loginBtn.disabled = true;

        // Get registered credentials from localStorage
        const registeredEmail = localStorage.getItem('registeredEmail');
        const registeredPassword = localStorage.getItem('registeredPassword');

        setTimeout(() => {
            if (email === registeredEmail && password === registeredPassword) {
                // Successful login
                if (remember) {
                    localStorage.setItem('rememberedEmail', email);
                    localStorage.setItem('rememberedPassword', password);
                } else {
                    localStorage.removeItem('rememberedEmail');
                    localStorage.removeItem('rememberedPassword');
                }
                
                // Redirect to dashboard
                window.location.href = 'collaborator-dashboard.html';
            } else {
                // Failed login
                loginError.textContent = 'Invalid email or password';
                loginBtn.textContent = originalBtnText;
                loginBtn.disabled = false;
                
                // Add shake animation to form
                loginForm.classList.add('shake');
                setTimeout(() => {
                    loginForm.classList.remove('shake');
                }, 500);

                // Add error class to inputs
                emailInput.classList.add('error');
                passwordInput.classList.add('error');
            }
        }, 1000);
    }

    // Check for remembered credentials
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    const rememberedPassword = localStorage.getItem('rememberedPassword');
    
    if (rememberedEmail && rememberedPassword) {
        emailInput.value = rememberedEmail;
        passwordInput.value = rememberedPassword;
        document.querySelector('input[name="remember"]').checked = true;
    }
}); 