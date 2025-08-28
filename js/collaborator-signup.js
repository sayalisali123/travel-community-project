document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('collaboratorSignupForm');
    const acceptTermsCheckbox = document.getElementById('acceptTerms');
    const proceedBtn = document.getElementById('proceedBtn');

    // Check if terms were accepted
    if (!localStorage.getItem('termsAccepted')) {
        window.location.href = 'collaborator-terms.html';
        return;
    }

    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(signupForm);
        const collaboratorData = {
            fullName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            agencyName: formData.get('agencyName'),
            agencyType: formData.get('agencyType'),
            website: formData.get('website'),
            address: formData.get('address'),
            description: formData.get('description'),
            socialMedia: {
                facebook: formData.get('facebook'),
                instagram: formData.get('instagram'),
                linkedin: formData.get('linkedin')
            }
        };

        // Handle file uploads
        const aadharCard = document.getElementById('aadharCard').files[0];
        const businessDocs = document.getElementById('businessDocs').files[0];

        // Here you would typically:
        // 1. Upload files to your server
        // 2. Send collaborator data to your backend
        // 3. Handle the response

        console.log('Registration data:', collaboratorData);
        console.log('Files:', { aadharCard, businessDocs });

        // Simulate API call
        setTimeout(() => {
            // Show success message
            alert('Registration submitted successfully! Please wait for admin approval.');
            // Redirect to login page
            window.location.href = 'collaborator-login.html';
        }, 1500);
    });

    // Preview image before upload
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function() {
            const file = this.files[0];
            if (file) {
                // Here you could add image preview functionality
                console.log('File selected:', file.name);
            }
        });
    });

    acceptTermsCheckbox.addEventListener('change', function() {
        proceedBtn.disabled = !this.checked;
    });

    window.proceedToRegistration = function() {
        if(acceptTermsCheckbox.checked) {
            window.location.href = 'collaborator-registration.html';
        }
    };
}); 