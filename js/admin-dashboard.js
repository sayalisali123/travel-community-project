// Admin Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check admin session
    checkAdminSession();
    
    // Initialize dashboard
    initializeDashboard();
    
    // Add event listeners
    addEventListeners();
});

function checkAdminSession() {
    const isAdminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    if (!isAdminLoggedIn) {
        window.location.href = 'admin-login.html';
        return;
    }
}

function initializeDashboard() {
    // Load all dashboard components
    loadDashboardStats();
    loadRecentActivity();
    loadLatestVerifications();
    setupVerificationButtons();
}

// Dashboard Stats Loading
async function loadDashboardStats() {
    try {
        // Fetch counts from database
        const stats = await fetchDashboardStats();
        updateDashboardUI(stats);
    } catch (error) {
        showError('Error loading dashboard statistics');
        console.error('Dashboard stats error:', error);
    }
}

async function fetchDashboardStats() {
    try {
        // Simulate database fetch - Replace with actual API calls
        const response = await fetch('/api/admin/dashboard/stats');
        const data = await response.json();
        return data;
    } catch (error) {
        // For demonstration, return mock data
        return {
            totalUsers: 150,
            totalCollaborators: 25,
            pendingVerifications: 10,
            activeChats: 45
        };
    }
}

function updateDashboardUI(stats) {
    // Update stats cards
    document.querySelector('.stat-card.users .stat-number').textContent = stats.totalUsers;
    document.querySelector('.stat-card.collaborators .stat-number').textContent = stats.totalCollaborators;
    document.querySelector('.stat-card.verifications .stat-number').textContent = stats.pendingVerifications;
    document.querySelector('.stat-card.chats .stat-number').textContent = stats.activeChats;
}

// Recent Activity Section
async function loadRecentActivity() {
    try {
        const activities = await fetchRecentActivities();
        displayRecentActivities(activities);
    } catch (error) {
        showError('Error loading recent activities');
        console.error('Recent activities error:', error);
    }
}

async function fetchRecentActivities() {
    try {
        // Simulate API call - Replace with actual API endpoint
        const response = await fetch('/api/admin/recent-activities');
        const data = await response.json();
        return data;
    } catch (error) {
        // Mock data for demonstration
        return [
            { type: 'user', action: 'registration', user: 'John Doe', timestamp: '2 mins ago' },
            { type: 'verification', action: 'submitted', user: 'Jane Smith', timestamp: '5 mins ago' },
            { type: 'chat', action: 'created', user: 'Mike Johnson', timestamp: '10 mins ago' },
            { type: 'collaborator', action: 'updated', user: 'Sarah Wilson', timestamp: '15 mins ago' },
            { type: 'verification', action: 'approved', user: 'Tom Brown', timestamp: '20 mins ago' }
        ];
    }
}

function displayRecentActivities(activities) {
    const activityList = document.querySelector('.activity-list');
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item ${activity.type}">
            <div class="activity-icon">
                <i class="fas fa-${getActivityIcon(activity.type)}"></i>
            </div>
            <div class="activity-details">
                <p><strong>${activity.user}</strong> ${activity.action}</p>
                <span class="activity-time">${activity.timestamp}</span>
            </div>
        </div>
    `).join('');
}

// Latest Verifications Section
async function loadLatestVerifications() {
    try {
        const verifications = await fetchLatestVerifications();
        displayLatestVerifications(verifications);
    } catch (error) {
        showError('Error loading verification requests');
        console.error('Verifications error:', error);
    }
}

async function fetchLatestVerifications() {
    try {
        // Simulate API call - Replace with actual API endpoint
        const response = await fetch('/api/admin/latest-verifications');
        const data = await response.json();
        return data;
    } catch (error) {
        // Mock data for demonstration
        return [
            { id: 'V001', name: 'Alice Brown', type: 'Aadhar', status: 'pending', timestamp: '2024-03-15 14:30' },
            { id: 'V002', name: 'Bob Wilson', type: 'Aadhar', status: 'pending', timestamp: '2024-03-15 13:45' },
            { id: 'V003', name: 'Carol Davis', type: 'Aadhar', status: 'pending', timestamp: '2024-03-15 13:15' },
            { id: 'V004', name: 'David Lee', type: 'Aadhar', status: 'pending', timestamp: '2024-03-15 12:30' },
            { id: 'V005', name: 'Emma White', type: 'Aadhar', status: 'pending', timestamp: '2024-03-15 12:00' }
        ];
    }
}

function displayLatestVerifications(verifications) {
    const verificationList = document.querySelector('.verification-list');
    verificationList.innerHTML = verifications.map(verification => `
        <div class="verification-item" data-id="${verification.id}">
            <div class="verification-info">
                <h4>${verification.name}</h4>
                <p>ID: ${verification.id} | Type: ${verification.type}</p>
                <span class="verification-time">${verification.timestamp}</span>
            </div>
            <div class="verification-status ${verification.status}">${verification.status}</div>
            <div class="verification-actions">
                <button class="action-btn success" onclick="handleSingleVerification('${verification.id}', 'approve')">
                    <i class="fas fa-check"></i> Approve
                </button>
                <button class="action-btn danger" onclick="handleSingleVerification('${verification.id}', 'reject')">
                    <i class="fas fa-times"></i> Reject
                </button>
            </div>
        </div>
    `).join('');
}

// Verification Actions
function setupVerificationButtons() {
    const approveAllBtn = document.querySelector('#approveAllBtn');
    const rejectAllBtn = document.querySelector('#rejectAllBtn');

    if (approveAllBtn) {
        approveAllBtn.addEventListener('click', () => handleBulkVerification('approve'));
    }
    if (rejectAllBtn) {
        rejectAllBtn.addEventListener('click', () => handleBulkVerification('reject'));
    }
}

async function handleBulkVerification(action) {
    const confirmMessage = `Are you sure you want to ${action} all pending verifications?`;
    if (!confirm(confirmMessage)) return;

    try {
        showLoader();
        const result = await processBulkVerification(action);
        
        if (result.success) {
            // Update UI
            const items = document.querySelectorAll('.verification-item');
            items.forEach(item => {
                item.classList.add(`${action}-animation`);
                setTimeout(() => item.remove(), 500);
            });

            // Show success message
            showSuccess(`Successfully ${action}ed all verifications`);
            
            // Refresh verification counts
            loadDashboardStats();
            
            // Send notifications to users
            sendBulkNotifications(action, result.verifications);
        } else {
            throw new Error(result.message);
        }
    } catch (error) {
        showError(`Failed to ${action} verifications: ${error.message}`);
    } finally {
        hideLoader();
    }
}

async function processBulkVerification(action) {
    try {
        // Simulate API call - Replace with actual API endpoint
        const response = await fetch('/api/admin/verifications/bulk', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action })
        });
        return await response.json();
    } catch (error) {
        // Mock successful response
        return {
            success: true,
            verifications: document.querySelectorAll('.verification-item').length,
            message: `All verifications ${action}ed successfully`
        };
    }
}

async function sendBulkNotifications(action, count) {
    const message = action === 'approve' 
        ? 'Your Aadhar verification has been approved!'
        : 'Your Aadhar verification has been rejected. Please contact support for more information.';

    try {
        // Simulate API call - Replace with actual notification service
        await fetch('/api/notifications/bulk', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action, message, count })
        });
    } catch (error) {
        console.error('Error sending notifications:', error);
    }
}

// UI Helpers
function showLoader() {
    const loader = document.createElement('div');
    loader.className = 'loader-overlay';
    loader.innerHTML = `
        <div class="loader">
            <i class="fas fa-spinner fa-spin"></i>
            <span>Processing...</span>
        </div>
    `;
    document.body.appendChild(loader);
}

function hideLoader() {
    const loader = document.querySelector('.loader-overlay');
    if (loader) {
        loader.remove();
    }
}

function showSuccess(message) {
    const toast = createToast('success', message);
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function showError(message) {
    const toast = createToast('error', message);
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
}

function createToast(type, message) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    return toast;
}

// Add these styles to your CSS
const style = document.createElement('style');
style.textContent = `
    .loader-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }

    .loader {
        background: white;
        padding: 20px 40px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .loader i {
        color: var(--primary-color);
        font-size: 1.5rem;
    }

    .toast {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease-out;
        z-index: 1000;
    }

    .toast.success {
        background: var(--success-color);
        color: white;
    }

    .toast.error {
        background: var(--danger-color);
        color: white;
    }

    .verification-item {
        transition: all 0.3s ease;
    }

    .approve-animation {
        animation: fadeOutUp 0.5s ease-out forwards;
    }

    .reject-animation {
        animation: fadeOutDown 0.5s ease-out forwards;
    }

    @keyframes fadeOutUp {
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }

    @keyframes fadeOutDown {
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }

    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
`;

document.head.appendChild(style); 