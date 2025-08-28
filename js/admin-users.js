// Users & Collaborators Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check admin session
    checkAdminSession();
    
    // Initialize the users page
    initializeUsersPage();
    
    // Setup real-time listeners
    setupRealtimeListeners();
});

function checkAdminSession() {
    const isAdminLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    if (!isAdminLoggedIn) {
        window.location.href = 'admin-login.html';
        return;
    }
}

function initializeUsersPage() {
    // Initialize DataTables
    initializeDataTable();
    
    // Load initial data
    loadUsersData();
    
    // Add event listeners
    setupEventListeners();
}

// DataTable Initialization
function initializeDataTable() {
    $('#usersTable').DataTable({
        columns: [
            { data: 'name', title: 'Name' },
            { data: 'email', title: 'Email' },
            { data: 'role', title: 'Role' },
            { data: 'aadharStatus', title: 'Aadhar Status' },
            { data: 'joinedDate', title: 'Joined Date' },
            { data: 'actions', title: 'Actions', orderable: false }
        ],
        order: [[4, 'desc']], // Sort by joined date by default
        responsive: true,
        pageLength: 10,
        dom: 'Bfrtip',
        buttons: ['csv', 'excel', 'pdf']
    });
}

// Real-time Database Integration
async function setupRealtimeListeners() {
    try {
        // Initialize Firebase (replace with your config)
        const firebaseConfig = {
            // Your Firebase configuration
        };
        
        firebase.initializeApp(firebaseConfig);
        const db = firebase.firestore();
        
        // Listen for real-time updates
        db.collection('users').onSnapshot(snapshot => {
            snapshot.docChanges().forEach(change => {
                const data = change.doc.data();
                const table = $('#usersTable').DataTable();
                
                if (change.type === 'added') {
                    addUserToTable(table, data, change.doc.id);
                }
                else if (change.type === 'modified') {
                    updateUserInTable(table, data, change.doc.id);
                }
                else if (change.type === 'removed') {
                    removeUserFromTable(table, change.doc.id);
                }
            });
        }, error => {
            console.error('Real-time listener error:', error);
            showError('Error in real-time updates');
        });
    } catch (error) {
        console.error('Firebase initialization error:', error);
        showError('Failed to initialize real-time updates');
    }
}

// Data Loading
async function loadUsersData() {
    try {
        showLoader();
        const users = await fetchUsersData();
        const table = $('#usersTable').DataTable();
        
        // Clear existing data
        table.clear();
        
        // Add all users
        users.forEach(user => {
            addUserToTable(table, user, user.id);
        });
        
        // Redraw the table
        table.draw();
        hideLoader();
    } catch (error) {
        console.error('Error loading users:', error);
        showError('Failed to load users data');
        hideLoader();
    }
}

async function fetchUsersData() {
    try {
        const db = firebase.firestore();
        const snapshot = await db.collection('users').get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        throw new Error('Failed to fetch users data');
    }
}

// Table Operations
function addUserToTable(table, userData, userId) {
    const rowNode = table.row.add({
        name: userData.name,
        email: userData.email,
        role: formatRole(userData.role),
        aadharStatus: formatStatus(userData.aadharStatus),
        joinedDate: formatDate(userData.joinedDate),
        actions: createActionButtons(userId)
    }).draw().node();
    
    $(rowNode).attr('data-user-id', userId);
}

function updateUserInTable(table, userData, userId) {
    const rowIndex = findRowIndex(table, userId);
    if (rowIndex !== -1) {
        table.row(rowIndex).data({
            name: userData.name,
            email: userData.email,
            role: formatRole(userData.role),
            aadharStatus: formatStatus(userData.aadharStatus),
            joinedDate: formatDate(userData.joinedDate),
            actions: createActionButtons(userId)
        }).draw();
    }
}

function removeUserFromTable(table, userId) {
    const rowIndex = findRowIndex(table, userId);
    if (rowIndex !== -1) {
        table.row(rowIndex).remove().draw();
    }
}

// Event Listeners
function setupEventListeners() {
    // View Profile button click
    $('#usersTable').on('click', '.view-profile-btn', function() {
        const userId = $(this).closest('tr').data('user-id');
        viewUserProfile(userId);
    });
    
    // Remove button click
    $('#usersTable').on('click', '.remove-user-btn', function() {
        const userId = $(this).closest('tr').data('user-id');
        confirmRemoveUser(userId);
    });
}

// User Actions
async function viewUserProfile(userId) {
    try {
        showLoader();
        const userData = await fetchUserProfile(userId);
        showProfileModal(userData);
    } catch (error) {
        showError('Failed to load user profile');
    } finally {
        hideLoader();
    }
}

async function confirmRemoveUser(userId) {
    const confirmed = await showConfirmDialog(
        'Remove User',
        'Are you sure you want to remove this user? This action cannot be undone.'
    );
    
    if (confirmed) {
        try {
            showLoader();
            await removeUser(userId);
            showSuccess('User removed successfully');
        } catch (error) {
            showError('Failed to remove user');
        } finally {
            hideLoader();
        }
    }
}

// UI Components
function createActionButtons(userId) {
    return `
        <button class="btn btn-info btn-sm view-profile-btn" data-user-id="${userId}">
            <i class="fas fa-user"></i> View Profile
        </button>
        <button class="btn btn-danger btn-sm remove-user-btn" data-user-id="${userId}">
            <i class="fas fa-trash"></i> Remove
        </button>
    `;
}

function showProfileModal(userData) {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.id = 'userProfileModal';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">User Profile</h5>
                    <button type="button" class="close" data-dismiss="modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="user-profile">
                        <div class="profile-header">
                            <div class="profile-avatar">
                                <i class="fas fa-user-circle"></i>
                            </div>
                            <div class="profile-info">
                                <h3>${userData.name}</h3>
                                <p class="role ${userData.role.toLowerCase()}">${userData.role}</p>
                            </div>
                        </div>
                        <div class="profile-details">
                            <div class="detail-item">
                                <span class="label">Email:</span>
                                <span class="value">${userData.email}</span>
                            </div>
                            <div class="detail-item">
                                <span class="label">Aadhar Status:</span>
                                <span class="value status-${userData.aadharStatus.toLowerCase()}">
                                    ${userData.aadharStatus}
                                </span>
                            </div>
                            <div class="detail-item">
                                <span class="label">Joined Date:</span>
                                <span class="value">${formatDate(userData.joinedDate)}</span>
                            </div>
                            ${userData.aadharNumber ? `
                                <div class="detail-item">
                                    <span class="label">Aadhar Number:</span>
                                    <span class="value">${maskAadhar(userData.aadharNumber)}</span>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    $(modal).modal('show');
    
    $(modal).on('hidden.bs.modal', function() {
        modal.remove();
    });
}

// Utility Functions
function formatRole(role) {
    return `<span class="badge badge-${role.toLowerCase()}">${role}</span>`;
}

function formatStatus(status) {
    const statusColors = {
        'Pending': 'warning',
        'Approved': 'success',
        'Rejected': 'danger'
    };
    return `<span class="badge badge-${statusColors[status]}">${status}</span>`;
}

function formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function findRowIndex(table, userId) {
    const rows = table.rows().nodes().toArray();
    return rows.findIndex(row => $(row).data('user-id') === userId);
}

function maskAadhar(aadharNumber) {
    return `XXXX-XXXX-${aadharNumber.slice(-4)}`;
}

// Add these styles
const style = document.createElement('style');
style.textContent = `
    .badge-user {
        background-color: var(--primary-color);
        color: white;
    }
    
    .badge-collaborator {
        background-color: var(--success-color);
        color: white;
    }
    
    .user-profile {
        padding: 20px;
    }
    
    .profile-header {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-bottom: 30px;
    }
    
    .profile-avatar {
        width: 80px;
        height: 80px;
        background-color: var(--bg-light);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2.5rem;
        color: var(--primary-color);
    }
    
    .profile-info h3 {
        margin: 0;
        color: var(--text-primary);
    }
    
    .profile-details {
        display: grid;
        gap: 15px;
    }
    
    .detail-item {
        display: flex;
        gap: 10px;
    }
    
    .detail-item .label {
        font-weight: 600;
        color: var(--text-secondary);
        min-width: 120px;
    }
    
    .detail-item .value {
        color: var(--text-primary);
    }
    
    .status-approved {
        color: var(--success-color);
    }
    
    .status-pending {
        color: var(--warning-color);
    }
    
    .status-rejected {
        color: var(--danger-color);
    }
`;

document.head.appendChild(style); 