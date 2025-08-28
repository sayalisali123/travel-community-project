// Initialize Quill editor
let quill;
document.addEventListener('DOMContentLoaded', () => {
    quill = new Quill('#blogEditor', {
        theme: 'snow',
        modules: {
            toolbar: [
                ['bold', 'italic', 'underline', 'strike'],
                ['blockquote', 'code-block'],
                [{ 'header': 1 }, { 'header': 2 }],
                [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                [{ 'script': 'sub'}, { 'script': 'super' }],
                [{ 'indent': '-1'}, { 'indent': '+1' }],
                ['link', 'image'],
                ['clean']
            ]
        },
        placeholder: 'Write your travel story...'
    });

    // Load initial blogs
    loadBlogs();

    // Set up tag filter input handler
    const tagFilter = document.getElementById('tagFilter');
    tagFilter.addEventListener('input', debounce(filterBlogs, 300));

    // Set up thumbnail preview
    const thumbnailInput = document.getElementById('blogThumbnail');
    thumbnailInput.addEventListener('change', handleThumbnailUpload);

    // Set up form submission
    const blogForm = document.getElementById('createBlogForm');
    blogForm.addEventListener('submit', handleBlogSubmit);
});

// Load and display blogs
function loadBlogs() {
    // Mock data - replace with actual API call
    const blogs = [
        {
            id: 1,
            title: 'Adventure in the Swiss Alps',
            author: {
                name: 'John Doe',
                avatar: 'https://via.placeholder.com/30',
            },
            thumbnail: 'https://via.placeholder.com/300x200',
            description: 'Exploring the breathtaking mountains and valleys of Switzerland...',
            tags: ['adventure', 'mountains', 'europe'],
            likes: 124,
            comments: 45,
            destination: 'europe'
        },
        {
            id: 2,
            title: 'Tokyo Street Food Tour',
            author: {
                name: 'Jane Smith',
                avatar: 'https://via.placeholder.com/30',
            },
            thumbnail: 'https://via.placeholder.com/300x200',
            description: 'A culinary journey through the vibrant streets of Tokyo, tasting the best local delicacies...',
            tags: ['food', 'culture', 'asia'],
            likes: 89,
            comments: 32,
            destination: 'asia'
        },
        {
            id: 3,
            title: 'Backpacking Through South America',
            author: {
                name: 'Mike Wilson',
                avatar: 'https://via.placeholder.com/30',
            },
            thumbnail: 'https://via.placeholder.com/300x200',
            description: 'From the Amazon rainforest to Machu Picchu, discovering the wonders of South America...',
            tags: ['backpacking', 'adventure', 'americas'],
            likes: 156,
            comments: 67,
            destination: 'americas'
        },
        {
            id: 4,
            title: 'Safari Adventure in Kenya',
            author: {
                name: 'Sarah Johnson',
                avatar: 'https://via.placeholder.com/30',
            },
            thumbnail: 'https://via.placeholder.com/300x200',
            description: 'Witnessing the incredible wildlife and stunning landscapes of the African savanna...',
            tags: ['wildlife', 'nature', 'africa'],
            likes: 203,
            comments: 88,
            destination: 'africa'
        }
    ];

    displayBlogs(blogs);
}

// Display blogs in the list
function displayBlogs(blogs) {
    const blogsList = document.getElementById('blogsList');
    blogsList.innerHTML = blogs.map(blog => `
        <div class="blog-card">
            <img src="${blog.thumbnail}" alt="${blog.title}" class="blog-thumbnail">
            <div class="blog-content">
                <h3 class="blog-title">${blog.title}</h3>
                <div class="blog-author">
                    <img src="${blog.author.avatar}" alt="${blog.author.name}" class="author-avatar">
                    <span class="author-name">${blog.author.name}</span>
                </div>
                <p class="blog-description">${blog.description}</p>
                <div class="blog-tags">
                    ${blog.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
                </div>
                <div class="blog-actions">
                    <div class="action-buttons">
                        <button class="action-btn" onclick="likeBlog(${blog.id})">
                            <i class="far fa-heart"></i>
                            <span>${blog.likes}</span>
                        </button>
                        <button class="action-btn" onclick="showComments(${blog.id})">
                            <i class="far fa-comment"></i>
                            <span>${blog.comments}</span>
                        </button>
                        <button class="action-btn" onclick="shareBlog(${blog.id})">
                            <i class="far fa-share-square"></i>
                        </button>
                    </div>
                    <a href="#" class="read-more-btn" onclick="readBlog(${blog.id})">Read More</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter blogs based on selected criteria
function filterBlogs() {
    const destination = document.getElementById('destinationFilter').value;
    const tags = document.getElementById('tagFilter').value.toLowerCase().split(',').map(tag => tag.trim());
    const sort = document.getElementById('sortFilter').value;

    // Mock filtering - replace with actual API call
    loadBlogs(); // Reload all blogs and apply filters
}

// Handle blog creation form submission
function handleBlogSubmit(e) {
    e.preventDefault();
    
    const blogData = {
        title: document.getElementById('blogTitle').value,
        destination: document.getElementById('blogDestination').value,
        tags: document.getElementById('blogTags').value.split(',').map(tag => tag.trim()),
        content: quill.root.innerHTML,
        thumbnail: document.getElementById('thumbnailPreview').querySelector('img')?.src
    };

    // Mock API call - replace with actual API call
    console.log('Creating blog:', blogData);
    closeCreateBlogModal();
    showNotification('Blog published successfully!', 'success');
}

// Handle thumbnail upload
function handleThumbnailUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('thumbnailPreview');
            preview.style.display = 'block';
            preview.innerHTML = `<img src="${e.target.result}" alt="Thumbnail preview">`;
        };
        reader.readAsDataURL(file);
    }
}

// Modal functions
function openCreateBlogModal() {
    const modal = document.getElementById('createBlogModal');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Initialize Quill if not already initialized
    if (!quill) {
        quill = new Quill('#blogEditor', {
            theme: 'snow',
            modules: {
                toolbar: [
                    ['bold', 'italic', 'underline', 'strike'],
                    ['blockquote', 'code-block'],
                    [{ 'header': 1 }, { 'header': 2 }],
                    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                    [{ 'script': 'sub'}, { 'script': 'super' }],
                    [{ 'indent': '-1'}, { 'indent': '+1' }],
                    ['link', 'image'],
                    ['clean']
                ]
            },
            placeholder: 'Write your travel story...'
        });
    }
}

function closeCreateBlogModal() {
    const modal = document.getElementById('createBlogModal');
    modal.style.display = 'none';
    document.body.style.overflow = ''; // Restore background scrolling
    document.getElementById('createBlogForm').reset();
    document.getElementById('thumbnailPreview').style.display = 'none';
    if (quill) {
        quill.setText('');
    }
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('createBlogModal');
    if (e.target === modal) {
        closeCreateBlogModal();
    }
});

// Blog interaction functions
function likeBlog(blogId) {
    console.log('Liking blog:', blogId);
    // Implement like functionality
}

function showComments(blogId) {
    console.log('Showing comments for blog:', blogId);
    // Implement comments display
}

function shareBlog(blogId) {
    console.log('Sharing blog:', blogId);
    // Implement share functionality
}

function readBlog(blogId) {
    console.log('Reading blog:', blogId);
    // Implement blog reading view
}

// Utility functions
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
} 