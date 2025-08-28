document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    
    const acceptCheckbox = document.getElementById('acceptTerms');
    const proceedBtn = document.getElementById('proceedBtn');

    console.log('Accept Checkbox:', acceptCheckbox);
    console.log('Proceed Button:', proceedBtn);

    if (!acceptCheckbox || !proceedBtn) {
        console.error('Required elements not found!');
        return;
    }

    // Enable/disable proceed button based on checkbox state
    acceptCheckbox.addEventListener('change', function() {
        console.log('Checkbox state changed:', this.checked);
        proceedBtn.disabled = !this.checked;
        console.log('Proceed button disabled:', proceedBtn.disabled);
    });

    // Handle proceed button click
    proceedBtn.addEventListener('click', function() {
        console.log('Proceed button clicked');
        if (acceptCheckbox.checked) {
            console.log('Terms accepted, redirecting to registration...');
            window.location.href = 'collaborator-registration.html';
        } else {
            console.log('Terms not accepted');
        }
    });
}); 