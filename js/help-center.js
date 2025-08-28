// Initialize the help center functionality
document.addEventListener('DOMContentLoaded', function() {
    setupFAQToggle();
    setupSearch();
    setupSupportForm();
    setupSidebarToggle();
    handleLogout();
});

// Function to setup FAQ toggle functionality
function setupFAQToggle() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = question.querySelector('i');
        
        question.addEventListener('click', () => {
            // Close all other answers
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.faq-answer').style.display = 'none';
                    otherItem.querySelector('i').classList.remove('fa-chevron-up');
                    otherItem.querySelector('i').classList.add('fa-chevron-down');
                }
            });
            
            // Toggle current answer
            const isOpen = answer.style.display === 'block';
            answer.style.display = isOpen ? 'none' : 'block';
            icon.classList.toggle('fa-chevron-up');
            icon.classList.toggle('fa-chevron-down');
        });
    });
}

// Function to setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('helpSearch');
    const faqItems = document.querySelectorAll('.faq-item');
    const topicCards = document.querySelectorAll('.topic-card');
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        // Search in FAQs
        faqItems.forEach(item => {
            const question = item.querySelector('h4').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
            
            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
        
        // Search in topic cards
        topicCards.forEach(card => {
            const title = card.querySelector('h4').textContent.toLowerCase();
            const description = card.querySelector('p').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Function to setup support form
function setupSupportForm() {
    const supportForm = document.getElementById('supportForm');
    
    supportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(supportForm);
        const ticketData = {
            subject: formData.get('subject'),
            description: formData.get('description'),
            priority: formData.get('priority'),
            timestamp: new Date().toISOString()
        };
        
        // Save ticket to localStorage
        const tickets = JSON.parse(localStorage.getItem('supportTickets') || '[]');
        tickets.push(ticketData);
        localStorage.setItem('supportTickets', JSON.stringify(tickets));
        
        // Show success message
        alert('Support ticket submitted successfully! We will get back to you soon.');
        supportForm.reset();
    });
}

// Function to handle logout
function handleLogout() {
    const logoutLink = document.getElementById('logoutLink');
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            // Clear all stored data
            localStorage.clear();
            sessionStorage.clear();
            // Redirect to index page
            window.location.href = 'index.html';
        });
    }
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

// Function to handle topic card clicks
document.querySelectorAll('.topic-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const topic = e.target.getAttribute('href').substring(1);
        
        // Scroll to the relevant section
        const section = document.getElementById(topic);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
}); 