// Authentication System
class AuthSystem {
    constructor() {
        this.isLoggedIn = false;
        this.user = null;
        this.credentials = {
            username: 'rakibalom',
            password: 'windowrakib'
        };
        this.init();
    }

    init() {
        // Check if already logged in (session)
        const session = localStorage.getItem('win11_session');
        if (session) {
            const data = JSON.parse(session);
            if (data.timestamp && (Date.now() - data.timestamp < 24 * 60 * 60 * 1000)) {
                this.isLoggedIn = true;
                this.user = data.user;
                this.showAdminIndicator();
            }
        }

        // Setup login form
        this.setupLoginForm();
    }

    setupLoginForm() {
        const form = document.getElementById('loginForm');
        const closeBtn = document.getElementById('closeLoginModal');
        const overlay = document.getElementById('loginOverlay');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.login();
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                this.closeLoginModal();
            });
        }

        if (overlay) {
            overlay.addEventListener('click', () => {
                this.closeLoginModal();
            });
        }
    }

    showLoginModal() {
        document.getElementById('loginModal').classList.remove('hidden');
        document.getElementById('loginUsername').focus();
    }

    closeLoginModal() {
        document.getElementById('loginModal').classList.add('hidden');
        document.getElementById('loginForm').reset();
    }

    login() {
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;

        if (username === this.credentials.username && password === this.credentials.password) {
            this.isLoggedIn = true;
            this.user = { username };
            
            // Save session
            localStorage.setItem('win11_session', JSON.stringify({
                user: this.user,
                timestamp: Date.now()
            }));

            this.closeLoginModal();
            this.showAdminIndicator();
            window.showToast('✓ Logged in successfully as Admin', 'success');
            
            // Refresh any open windows to show admin controls
            if (window.windowManager) {
                window.windowManager.refreshAllWindows();
            }
        } else {
            window.showToast('✗ Invalid username or password', 'error');
            // Shake animation
            const modal = document.querySelector('.modal-content');
            modal.style.animation = 'shake 0.5s';
            setTimeout(() => {
                modal.style.animation = '';
            }, 500);
        }
    }

    logout() {
        this.isLoggedIn = false;
        this.user = null;
        localStorage.removeItem('win11_session');
        this.hideAdminIndicator();
        window.showToast('✓ Logged out successfully', 'info');
        
        // Refresh windows
        if (window.windowManager) {
            window.windowManager.refreshAllWindows();
        }
    }

    showAdminIndicator() {
        const indicator = document.getElementById('adminIndicator');
        if (indicator) {
            indicator.classList.remove('hidden');
            
            // Add click to logout
            indicator.style.cursor = 'pointer';
            indicator.title = 'Click to logout';
            indicator.onclick = () => {
                if (confirm('Are you sure you want to logout?')) {
                    this.logout();
                }
            };
        }
    }

    hideAdminIndicator() {
        const indicator = document.getElementById('adminIndicator');
        if (indicator) {
            indicator.classList.add('hidden');
        }
    }

    requireAuth(callback) {
        if (this.isLoggedIn) {
            callback();
        } else {
            this.showLoginModal();
        }
    }
}

// Add shake animation to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Initialize auth system
window.authSystem = new AuthSystem();