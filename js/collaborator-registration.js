document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    
    const form = document.getElementById('collaboratorForm');
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    let currentStep = 1;

    console.log('Form:', form);
    console.log('Steps:', steps);
    console.log('Progress Steps:', progressSteps);

    // Show current step
    function showStep(step) {
        console.log('Showing step:', step);
        steps.forEach(s => {
            s.classList.remove('active');
            s.style.display = 'none';
        });
        
        const currentStepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        console.log('Current step element:', currentStepElement);
        
        if (currentStepElement) {
            currentStepElement.style.display = 'block';
            setTimeout(() => {
                currentStepElement.classList.add('active');
            }, 10);
        }
        
        // Update progress bar
        progressSteps.forEach((ps, index) => {
            if (index + 1 <= step) {
                ps.classList.add('active');
            } else {
                ps.classList.remove('active');
            }
        });
    }

    // Form validation
    function validateStep(step) {
        console.log('Validating step:', step);
        const currentStepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            const errorElement = field.nextElementSibling;
            
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('error');
                errorElement.textContent = 'This field is required';
            } else {
                field.classList.remove('error');
                errorElement.textContent = '';

                // Additional validation for specific fields
                if (field.id === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value.trim())) {
                        isValid = false;
                        field.classList.add('error');
                        errorElement.textContent = 'Please enter a valid email address';
                    }
                }
                else if (field.id === 'phone') {
                    const phoneRegex = /^\d{10}$/;
                    if (!phoneRegex.test(field.value.trim())) {
                        isValid = false;
                        field.classList.add('error');
                        errorElement.textContent = 'Please enter a valid 10-digit phone number';
                    }
                }
                else if (field.id === 'password') {
                    if (field.value.length < 8) {
                        isValid = false;
                        field.classList.add('error');
                        errorElement.textContent = 'Password must be at least 8 characters long';
                    }
                }
                else if (field.id === 'confirmPassword') {
                    const password = document.getElementById('password').value;
                    if (field.value !== password) {
                        isValid = false;
                        field.classList.add('error');
                        errorElement.textContent = 'Passwords do not match';
                    }
                }
            }
        });

        console.log('Step validation result:', isValid);
        return isValid;
    }

    // Navigation buttons
    document.querySelectorAll('.next-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            console.log('Next button clicked');
            if (validateStep(currentStep)) {
                currentStep++;
                showStep(currentStep);
            }
        });
    });

    document.querySelectorAll('.prev-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            console.log('Previous button clicked');
            currentStep--;
            showStep(currentStep);
        });
    });

    // File input preview
    document.querySelectorAll('input[type="file"]').forEach(input => {
        input.addEventListener('change', function() {
            console.log('File input changed');
            const preview = this.parentElement.querySelector('.file-preview');
            if (this.files.length > 0) {
                preview.textContent = `Selected file: ${this.files[0].name}`;
                preview.style.display = 'block';
            } else {
                preview.style.display = 'none';
            }
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        console.log('Form submitted');
        e.preventDefault();
        
        if (validateStep(currentStep)) {
            // Get form data
            const formData = {
                fullName: document.getElementById('fullName').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                password: document.getElementById('password').value,
                agencyName: document.getElementById('agencyName').value.trim(),
                agencyType: document.getElementById('agencyType').value,
                website: document.getElementById('website').value.trim(),
                address: document.getElementById('address').value.trim(),
                description: document.getElementById('description').value.trim()
            };

            // Store registration data in localStorage
            localStorage.setItem('registeredEmail', formData.email);
            localStorage.setItem('registeredPassword', formData.password);
            localStorage.setItem('registeredName', formData.fullName);
            localStorage.setItem('registeredAgency', formData.agencyName);
            localStorage.setItem('registrationComplete', 'true');

            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <h3>Registration Successful!</h3>
                <p>Redirecting to login page...</p>
            `;
            form.innerHTML = '';
            form.appendChild(successMessage);

            // Redirect to login page after 2 seconds
            setTimeout(() => {
                window.location.href = 'collaborator-login.html';
            }, 2000);
        }
    });

    // Initialize the form
    console.log('Initializing form');
    showStep(1);
}); 