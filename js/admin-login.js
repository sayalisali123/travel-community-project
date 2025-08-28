// Admin Login Handler
function handleAdminLogin(event) {
    event.preventDefault();
    
    const username = event.target.querySelector('input[type="text"]').value;
    const password = event.target.querySelector('input[type="password"]').value;
    
    // Basic validation
    if (!username || !password) {
        showError('Please fill in all fields');
        return false;
    }
    
    // Here you would typically make an API call to verify admin credentials
    // For demo purposes, we'll use a simple check
    if ((username === 'admin' && password === 'admin123') || 
        (username === 'krutika' && password === 'krutika123')) {
        // Store admin login state
        localStorage.setItem('adminLoggedIn', 'true');
        localStorage.setItem('adminUsername', username);
        
        // Redirect to admin dashboard
        window.location.href = 'admin-dashboard.html';
    } else {
        showError('Invalid credentials. Please try again.');
        // Add shake animation to form
        const form = event.target;
        form.classList.add('shake');
        setTimeout(() => form.classList.remove('shake'), 500);
    }
    
    return false;
}

// Error message display
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    const form = document.querySelector('form');
    form.insertBefore(errorDiv, form.firstChild);
    
    // Remove error message after 3 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// Add input validation
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('input', function() {
        // Remove error message when user starts typing
        const errorMessage = document.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
        
        // Add validation for security code (4 digits)
        if (this.placeholder === 'Security Code') {
            const codeRegex = /^\d{4}$/;
            if (!codeRegex.test(this.value)) {
                this.setCustomValidity('Security code must be 4 digits');
            } else {
                this.setCustomValidity('');
            }
        }
    });
});

// Add shake animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    .shake {
        animation: shake 0.5s ease-in-out;
    }
    .error-message {
        background: #fff3f3;
        color: #e74c3c;
        padding: 10px;
        border-radius: 5px;
        margin-bottom: 20px;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: fadeIn 0.3s ease;
    }
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('adminLoginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const securityCode = document.getElementById('securityCode').value;
        
        // Demo credentials - in production, this should be handled securely
        if (username === 'admin' && password === 'admin123' && securityCode === '1234') {
            // Store admin login state
            localStorage.setItem('adminLoggedIn', 'true');
            localStorage.setItem('adminUsername', username);
            
            // Redirect to admin dashboard
            window.location.href = 'admin-dashboard.html';
        } else {
            // Show error message
            const errorMessage = document.getElementById('errorMessage');
            errorMessage.textContent = 'Invalid credentials. Please try again.';
            errorMessage.style.display = 'block';
            
            // Clear password and security code fields
            document.getElementById('password').value = '';
            document.getElementById('securityCode').value = '';
        }
    });
}); 