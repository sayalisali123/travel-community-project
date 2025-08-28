// Get the form element
const tourForm = document.getElementById('tourForm');
const addDayButton = document.getElementById('addDay');
const itineraryContainer = document.getElementById('itineraryContainer');

// Media handling functionality
const mediaInput = document.getElementById('tourMedia');
const mediaPreview = document.getElementById('mediaPreview');
const selectedFiles = document.getElementById('selectedFiles');
let uploadedFiles = [];

// Handle media selection
mediaInput.addEventListener('change', handleMediaSelection);

function handleMediaSelection(event) {
    const files = Array.from(event.target.files);
    const maxFiles = 5;
    
    if (uploadedFiles.length + files.length > maxFiles) {
        alert(`You can only upload up to ${maxFiles} files. Please remove some files first.`);
        return;
    }

    files.forEach(file => {
        if (!isValidFileType(file)) {
            alert(`File type not supported: ${file.name}\nPlease upload only images (JPG, PNG) or videos (MP4, WebM).`);
            return;
        }
        
        if (file.size > 50 * 1024 * 1024) { // 50MB limit
            alert(`File too large: ${file.name}\nMaximum file size is 50MB.`);
            return;
        }

        uploadedFiles.push(file);
        displayFilePreview(file);
        addToFileList(file);
    });

    updatePlaceholder();
}

function isValidFileType(file) {
    const validImageTypes = ['image/jpeg', 'image/png'];
    const validVideoTypes = ['video/mp4', 'video/webm'];
    return [...validImageTypes, ...validVideoTypes].includes(file.type);
}

function displayFilePreview(file) {
    const mediaItem = document.createElement('div');
    mediaItem.className = 'media-item';

    if (file.type.startsWith('image/')) {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        mediaItem.appendChild(img);
    } else if (file.type.startsWith('video/')) {
        const video = document.createElement('video');
        video.src = URL.createObjectURL(file);
        video.controls = true;
        mediaItem.appendChild(video);
    }

    const removeButton = document.createElement('button');
    removeButton.className = 'remove-media';
    removeButton.innerHTML = '<i class="fas fa-times"></i>';
    removeButton.onclick = () => removeMedia(file, mediaItem);

    const mediaType = document.createElement('span');
    mediaType.className = 'media-type';
    mediaType.textContent = file.type.startsWith('image/') ? 'Image' : 'Video';

    mediaItem.appendChild(removeButton);
    mediaItem.appendChild(mediaType);
    mediaPreview.appendChild(mediaItem);
}

function addToFileList(file) {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';

    const fileInfo = document.createElement('div');
    fileInfo.className = 'file-info';
    
    const icon = document.createElement('i');
    icon.className = file.type.startsWith('image/') ? 'fas fa-image' : 'fas fa-video';
    
    const details = document.createElement('div');
    details.innerHTML = `
        <span class="file-name">${file.name}</span>
        <span class="file-size">${formatFileSize(file.size)}</span>
    `;

    const removeButton = document.createElement('button');
    removeButton.className = 'remove-file';
    removeButton.innerHTML = '<i class="fas fa-trash"></i>';
    removeButton.onclick = () => removeMedia(file, fileItem);

    fileInfo.appendChild(icon);
    fileInfo.appendChild(details);
    fileItem.appendChild(fileInfo);
    fileItem.appendChild(removeButton);
    selectedFiles.appendChild(fileItem);
}

function removeMedia(file, element) {
    const index = uploadedFiles.indexOf(file);
    if (index > -1) {
        uploadedFiles.splice(index, 1);
        element.remove();
        
        // Remove the corresponding preview or list item
        const previewItems = mediaPreview.querySelectorAll('.media-item');
        const listItems = selectedFiles.querySelectorAll('.file-item');
        
        if (element.classList.contains('media-item')) {
            listItems[index].remove();
        } else {
            previewItems[index].remove();
        }
    }
    updatePlaceholder();
}

function updatePlaceholder() {
    const placeholder = mediaPreview.querySelector('.placeholder');
    if (uploadedFiles.length === 0) {
        if (!placeholder) {
            const newPlaceholder = document.createElement('div');
            newPlaceholder.className = 'placeholder';
            newPlaceholder.innerHTML = `
                <i class="fas fa-cloud-upload-alt"></i>
                <span>No media selected</span>
                <span class="hint">Click or drag files to upload</span>
            `;
            mediaPreview.appendChild(newPlaceholder);
        }
    } else if (placeholder) {
        placeholder.remove();
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Handle adding new day to itinerary
let dayCount = 1;
addDayButton.addEventListener('click', function() {
    dayCount++;
    const dayContainer = document.createElement('div');
    dayContainer.className = 'day-container';
    dayContainer.innerHTML = `
        <h4>
            <i class="fas fa-calendar-day"></i>
            Day ${dayCount}
            <button type="button" class="btn-remove-day" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </h4>
        <textarea name="itinerary_day_${dayCount}" placeholder="Enter detailed itinerary for Day ${dayCount}" required></textarea>
    `;
    itineraryContainer.appendChild(dayContainer);
});

// Function to show success message
function showSuccessMessage(message) {
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    tourForm.insertBefore(successMessage, tourForm.firstChild);
    setTimeout(() => successMessage.remove(), 3000);
}

// Function to show error message
function showErrorMessage(message) {
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.style.backgroundColor = '#e74c3c';
    errorMessage.style.color = 'white';
    errorMessage.style.padding = '1rem';
    errorMessage.style.borderRadius = '12px';
    errorMessage.style.marginBottom = '1.5rem';
    errorMessage.innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>${message}</span>
    `;
    tourForm.insertBefore(errorMessage, tourForm.firstChild);
    setTimeout(() => errorMessage.remove(), 3000);
}

// Handle form submission
tourForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    // Create FormData object
    const formData = new FormData(tourForm);
    
    // Get all itinerary days
    const itineraryDays = {};
    document.querySelectorAll('[name^="itinerary_day_"]').forEach(textarea => {
        const dayNumber = textarea.name.split('_')[2];
        itineraryDays[`day${dayNumber}`] = textarea.value;
    });

    // Create tour object with unique ID
    const tourData = {
        id: Date.now().toString(), // Add unique ID
        title: formData.get('tourTitle'),
        date: formData.get('tourDate'),
        duration: formData.get('duration'),
        location: formData.get('location'),
        category: formData.get('category'),
        capacity: formData.get('capacity'),
        price: formData.get('price'),
        description: formData.get('description'),
        itinerary: itineraryDays,
        status: 'upcoming',
        createdAt: new Date().toISOString(),
        media: uploadedFiles.map(file => ({
            name: file.name,
            type: file.type,
            size: file.size
        }))
    };

    try {
        // Get existing tours
        let savedTours = JSON.parse(localStorage.getItem('tours') || '[]');
        
        // Check for duplicate tours
        const isDuplicate = savedTours.some(tour => 
            tour.title === tourData.title && 
            tour.date === tourData.date &&
            tour.location === tourData.location
        );

        if (isDuplicate) {
            showErrorMessage('A tour with the same title, date, and location already exists.');
            return;
        }

        // Add new tour
        savedTours.push(tourData);
        
        // Save to localStorage
        localStorage.setItem('tours', JSON.stringify(savedTours));

        // Show success message
        showSuccessMessage('Tour created successfully!');

        // Reset form
        setTimeout(() => {
            tourForm.reset();
            mediaPreview.innerHTML = `
                <div class="placeholder">
                    <i class="fas fa-cloud-upload-alt"></i>
                    <span>No media selected</span>
                    <span class="hint">Click or drag files to upload</span>
                </div>`;
            selectedFiles.innerHTML = '';
            uploadedFiles = [];
            
            // Reset itinerary to just one day
            itineraryContainer.innerHTML = `
                <div class="day-container">
                    <h4>
                        <i class="fas fa-calendar-day"></i>
                        Day 1
                    </h4>
                    <textarea name="itinerary_day_1" placeholder="Enter detailed itinerary for Day 1" required></textarea>
                </div>`;
            dayCount = 1;

            // Redirect to my tours page
            window.location.href = 'my-tours.html';
        }, 2000);

    } catch (error) {
        console.error('Error saving tour:', error);
        showErrorMessage('Error saving tour. Please try again.');
    }
}); 