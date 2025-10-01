/* ============================================
   DisCom Web Application - JavaScript
   ============================================= */


// ===== APPLICATION STATE =====
const AppState = {
    user: {
        name: 'John Doe',
        contact: '+91 98765 43210',
        email: 'john.doe@example.com',
        consumerId: 'CONS123456'
    },
    isLoading: true,
    complaints: [] // Will be populated from backend
};



// ===== DOM ELEMENTS =====
const DOMElements = {
    loader: null,
    mainContent: null,
    currentYear: null,
    userProfile: null
};



// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Cache DOM elements
    cacheDOMElements();
    
    // Set current year in footer
    setCurrentYear();
    
    // Initialize loader
    initializeLoader();
    
    // Load user data
    loadUserData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Check for saved theme preference
    initializeTheme();
    
    console.log('DisCom Application Initialized');
});



// ===== CACHE DOM ELEMENTS =====
function cacheDOMElements() {
    DOMElements.loader = document.getElementById('loader');
    DOMElements.mainContent = document.getElementById('mainContent');
    DOMElements.currentYear = document.getElementById('currentYear');
    DOMElements.userProfile = document.getElementById('userProfile');
}



// ===== LOADER FUNCTIONALITY =====
function initializeLoader() {
    const LOADER_DURATION = 2500; // 2.5 seconds
    const FADE_DURATION = 500; // 0.5 seconds
    
    setTimeout(function() {
        hideLoader();
    }, LOADER_DURATION);
}


function hideLoader() {
    if (DOMElements.loader && DOMElements.mainContent) {
        DOMElements.loader.classList.add('fade-out');
        DOMElements.mainContent.classList.add('fade-in');
        
        setTimeout(function() {
            DOMElements.loader.style.display = 'none';
            AppState.isLoading = false;
        }, 500);
    }
}


function showLoader() {
    if (DOMElements.loader && DOMElements.mainContent) {
        DOMElements.loader.style.display = 'flex';
        DOMElements.loader.classList.remove('fade-out');
        DOMElements.mainContent.classList.remove('fade-in');
        AppState.isLoading = true;
    }
}



// ===== FOOTER YEAR =====
function setCurrentYear() {
    if (DOMElements.currentYear) {
        DOMElements.currentYear.textContent = new Date().getFullYear();
    }
}



// ===== USER DATA MANAGEMENT =====
function loadUserData() {
    // This would typically fetch from backend API
    // For now, using the state data
    updateUserProfile(AppState.user);
}


function updateUserProfile(userData) {
    const userNameElement = document.getElementById('userName');
    const userContactElement = document.getElementById('userContact');
    
    if (userNameElement) {
        userNameElement.textContent = userData.name;
    }
    
    if (userContactElement) {
        userContactElement.textContent = userData.contact;
    }
}



// ===== ACTION CARD HANDLERS =====

function handleRegisterComplaint() {
  window.location.href = 'register.html';
}

function handleViewStatus() {
    console.log('Navigate to View Complaint Status');
    
    showNotification('Loading complaint status...', 'info');
    
    setTimeout(() => {
        alert('View Complaint Status page will be available soon!\n\nFeatures include:\n• Real-time status updates\n• Complaint history\n• Estimated resolution time\n• Support contact information');
    }, 500);
}



// ===== EVENT LISTENERS =====
function setupEventListeners() {
    const registerCard = document.getElementById('registerCard');
    const statusCard = document.getElementById('statusCard');
    
    if (registerCard) {
        registerCard.addEventListener('click', handleRegisterComplaint);
        registerCard.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleRegisterComplaint();
            }
        });
    }
    
    if (statusCard) {
        statusCard.addEventListener('click', handleViewStatus);
        statusCard.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleViewStatus();
            }
        });
    }
    
    const userProfileBtn = document.getElementById('userProfileBtn');
    if (userProfileBtn) {
        userProfileBtn.addEventListener('click', toggleUserDropdown);
    }
    
    document.addEventListener('click', function(e) {
        const dropdown = document.getElementById('userDropdown');
        const userProfileBtn = document.getElementById('userProfileBtn');
        
        if (dropdown && userProfileBtn && 
            !dropdown.contains(e.target) && 
            !userProfileBtn.contains(e.target)) {
            dropdown.classList.add('hidden');
        }
    });
}



// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info', duration = 3000) {
    const existingNotification = document.querySelector('.toast');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `toast toast-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, duration);
}



// ===== USER DROPDOWN MENU =====
function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('hidden');
    }
}



// ===== THEME MANAGEMENT =====
function initializeTheme() {
    const savedTheme = localStorage.getItem('discom-theme') || 'light';
    applyTheme(savedTheme);
}


function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('discom-theme', theme);
}


function toggleTheme() {
    const currentTheme = localStorage.getItem('discom-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
}



// ===== API INTEGRATION (Backend Ready) =====
const API = {
    baseURL: '/api', 
    
    async registerComplaint(complaintData) {
        try {
            const response = await fetch(`${this.baseURL}/complaints`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.getAuthToken()}`
                },
                body: JSON.stringify(complaintData)
            });
            
            if (!response.ok) {
                throw new Error('Failed to register complaint');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Error registering complaint:', error);
            showNotification('Failed to register complaint. Please try again.', 'error');
            throw error;
        }
    },
    
    async getComplaintStatus(complaintId) {
        try {
            const response = await fetch(`${this.baseURL}/complaints/${complaintId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.getAuthToken()}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch complaint status');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Error fetching complaint status:', error);
            showNotification('Failed to load complaint status.', 'error');
            throw error;
        }
    },
    
    async getUserComplaints() {
        try {
            const response = await fetch(`${this.baseURL}/complaints/user`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${this.getAuthToken()}`
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch complaints');
            }
            
            return await response.json();
        } catch (error) {
            console.error('Error fetching complaints:', error);
            showNotification('Failed to load complaints.', 'error');
            throw error;
        }
    },
    
    getAuthToken() {
        return localStorage.getItem('discom-auth-token') || '';
    },
    
    setAuthToken(token) {
        localStorage.setItem('discom-auth-token', token);
    },
    
    clearAuthToken() {
        localStorage.removeItem('discom-auth-token');
    }
};



// ===== UTILITY FUNCTIONS =====

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-IN', options);
}

function validatePhone(phone) {
    const phoneRegex = /^[+]?[\d\s\-()]{10,}$/;
    return phoneRegex.test(phone);
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success', 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        showNotification('Failed to copy to clipboard', 'error');
    });
}



// ===== LOGOUT FUNCTIONALITY =====
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        API.clearAuthToken();
        showNotification('Logging out...', 'info');
        
        setTimeout(() => {
            window.location.href = '/login';
        }, 1000);
    }
}



// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});



// ===== PERFORMANCE MONITORING =====
window.addEventListener('load', function() {
    if ('performance' in window) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page load time: ${pageLoadTime}ms`);
    }
});



// ===== EXPORT FOR MODULE USE (if needed) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AppState,
        API,
        handleRegisterComplaint,
        handleViewStatus,
        showNotification,
        validatePhone,
        validateEmail,
        formatDate
    };
}
