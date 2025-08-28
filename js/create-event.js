document.addEventListener('DOMContentLoaded', function() {
    // Sidebar Toggle
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }

    // Add Another Day Button
    const addDayBtn = document.querySelector('.btn-add-day');
    const itineraryDays = document.getElementById('itineraryDays');
    
    if (addDayBtn) {
        addDayBtn.addEventListener('click', function() {
            const dayCount = itineraryDays.children.length + 1;
            const dayDiv = document.createElement('div');
            dayDiv.className = 'itinerary-day';
            dayDiv.innerHTML = `
                <div class="day-header">
                    <h4>Day ${dayCount}</h4>
                    <button type="button" class="btn-remove-day">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="form-group">
                    <label>Day Title</label>
                    <input type="text" name="day${dayCount}Title" required>
                </div>
                <div class="form-group">
                    <label>Activities</label>
                    <textarea name="day${dayCount}Activities" required></textarea>
                </div>
                <div class="form-group">
                    <label>Meals Included</label>
                    <div class="checkbox-group">
                        <label>
                            <input type="checkbox" name="day${dayCount}Meals" value="breakfast"> Breakfast
                        </label>
                        <label>
                            <input type="checkbox" name="day${dayCount}Meals" value="lunch"> Lunch
                        </label>
                        <label>
                            <input type="checkbox" name="day${dayCount}Meals" value="dinner"> Dinner
                        </label>
                    </div>
                </div>
            `;
            
            itineraryDays.appendChild(dayDiv);
            
            // Add remove button functionality
            const removeBtn = dayDiv.querySelector('.btn-remove-day');
            removeBtn.addEventListener('click', function() {
                dayDiv.remove();
            });
        });
    }

    // Photo Upload Preview
    const photoInput = document.getElementById('photos');
    const photoPreview = document.querySelector('.photo-preview');
    
    if (photoInput) {
        photoInput.addEventListener('change', function() {
            photoPreview.innerHTML = '';
            Array.from(this.files).forEach(file => {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    photoPreview.appendChild(img);
                }
                reader.readAsDataURL(file);
            });
        });
    }

    // Date Validation
    const startDate = document.getElementById('eventDate');
    const endDate = document.getElementById('eventEndDate');
    
    if (startDate && endDate) {
        startDate.addEventListener('change', function() {
            endDate.min = this.value;
            if (endDate.value && endDate.value < this.value) {
                endDate.value = this.value;
            }
        });
    }

    // Early Bird Discount Validation
    const earlyBirdDiscount = document.getElementById('earlyBirdDiscount');
    const earlyBirdEndDate = document.getElementById('earlyBirdEndDate');
    
    if (earlyBirdDiscount && earlyBirdEndDate) {
        earlyBirdDiscount.addEventListener('input', function() {
            if (this.value > 100) {
                this.value = 100;
            }
        });
    }

    // Form Submission
    const createEventForm = document.getElementById('createEventForm');
    
    if (createEventForm) {
        createEventForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Show loading state
                const submitBtn = createEventForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Creating Event...';
                submitBtn.disabled = true;

                // Get form data
                const formData = new FormData(this);
                const eventData = {
                    id: generateEventId(),
                    title: formData.get('eventTitle'),
                    description: formData.get('eventDescription'),
                    startDate: formData.get('eventDate'),
                    endDate: formData.get('eventEndDate'),
                    startTime: formData.get('eventTime'),
                    price: formData.get('eventPrice'),
                    maxParticipants: formData.get('maxParticipants'),
                    itinerary: getItineraryData(),
                    offers: formData.get('offers'),
                    earlyBirdDiscount: formData.get('earlyBirdDiscount'),
                    earlyBirdEndDate: formData.get('earlyBirdEndDate'),
                    guidelines: formData.get('guidelines'),
                    requirements: formData.get('requirements'),
                    createdAt: new Date().toISOString(),
                    createdBy: localStorage.getItem('registeredEmail')
                };

                // Store event data
                saveEvent(eventData);

                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.innerHTML = `
                    <i class="fas fa-check-circle"></i>
                    <h3>Event Created Successfully!</h3>
                    <p>Redirecting to dashboard...</p>
                `;
                this.innerHTML = '';
                this.appendChild(successMessage);

                // Redirect to dashboard after 2 seconds
                setTimeout(() => {
                    window.location.href = 'collaborator-dashboard.html';
                }, 2000);
            }
        });
    }
});

function validateForm() {
    const requiredFields = document.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
            const errorMsg = field.nextElementSibling || document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.textContent = 'This field is required';
            if (!field.nextElementSibling) {
                field.parentElement.appendChild(errorMsg);
            }
        } else {
            field.classList.remove('error');
            if (field.nextElementSibling) {
                field.nextElementSibling.textContent = '';
            }
        }
    });

    return isValid;
}

function addItineraryDay(dayNumber) {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'itinerary-day';
    dayDiv.innerHTML = `
        <div class="day-header">
            <h4>Day ${dayNumber}</h4>
            <button type="button" class="btn-remove-day" onclick="removeDay(this)">
                <i class="fas fa-trash"></i>
            </button>
        </div>
        <div class="form-group">
            <label>Day Title</label>
            <input type="text" name="day${dayNumber}Title" required>
        </div>
        <div class="form-group">
            <label>Activities</label>
            <textarea name="day${dayNumber}Activities" required></textarea>
        </div>
        <div class="form-group">
            <label>Meals Included</label>
            <div class="checkbox-group">
                <label>
                    <input type="checkbox" name="day${dayNumber}Meals" value="breakfast"> Breakfast
                </label>
                <label>
                    <input type="checkbox" name="day${dayNumber}Meals" value="lunch"> Lunch
                </label>
                <label>
                    <input type="checkbox" name="day${dayNumber}Meals" value="dinner"> Dinner
                </label>
            </div>
        </div>
    `;

    document.getElementById('itineraryDays').appendChild(dayDiv);
}

function removeDay(button) {
    button.closest('.itinerary-day').remove();
    updateDayNumbers();
}

function updateDayNumbers() {
    document.querySelectorAll('.itinerary-day').forEach((day, index) => {
        day.querySelector('h4').textContent = `Day ${index + 1}`;
    });
}

function getItineraryData() {
    const itinerary = [];
    document.querySelectorAll('.itinerary-day').forEach((day, index) => {
        itinerary.push({
            dayNumber: index + 1,
            title: day.querySelector('input[type="text"]').value,
            activities: day.querySelector('textarea').value,
            meals: [...day.querySelectorAll('input[type="checkbox"]:checked')].map(cb => cb.value)
        });
    });
    return itinerary;
}

function generateEventId() {
    return 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function saveEvent(eventData) {
    // Get existing events
    let events = JSON.parse(localStorage.getItem('createdEvents')) || [];
    
    // Add new event
    events.push(eventData);
    
    // Save back to localStorage
    localStorage.setItem('createdEvents', JSON.stringify(events));
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
} 