// Main Application Class
class Windows11App {
    constructor() {
        this.apps = [
            { name: 'explorer', title: 'File Explorer', icon: 'fa-folder', color: 'yellow', category: 'System' },
            { name: 'about', title: 'About Me', icon: 'fa-user', color: 'blue', category: 'Portfolio' },
            { name: 'projects', title: 'Projects', icon: 'fa-briefcase', color: 'purple', category: 'Portfolio' },
            { name: 'resume', title: 'Resume', icon: 'fa-file-alt', color: 'green', category: 'Portfolio' },
            { name: 'contact', title: 'Contact', icon: 'fa-envelope', color: 'red', category: 'Portfolio' },
            { name: 'gallery', title: 'Gallery', icon: 'fa-images', color: 'pink', category: 'Portfolio' },
            { name: 'skills', title: 'Skills', icon: 'fa-code', color: 'indigo', category: 'Portfolio' },
            { name: 'settings', title: 'Settings', icon: 'fa-cog', color: 'gray', category: 'System' },
            { name: 'recycle', title: 'Recycle Bin', icon: 'fa-trash', color: 'gray', category: 'System' }
        ];

        this.notifications = [];
        this.quickSettings = [
            { id: 'wifi', icon: 'fa-wifi', label: 'WiFi', active: true },
            { id: 'bluetooth', icon: 'fa-bluetooth', label: 'Bluetooth', active: false },
            { id: 'airplane', icon: 'fa-plane', label: 'Airplane', active: false }
        ];

        this.init();
    }

    init() {
        // Hide loading screen
        setTimeout(() => {
            document.getElementById('loadingScreen').classList.add('hidden');
        }, 1500);

        // Load saved wallpaper
        const savedWallpaper = localStorage.getItem('win11_wallpaper');
        if (savedWallpaper) {
            document.getElementById('desktop').style.backgroundImage = `url('${savedWallpaper}')`;
        }

        // Setup all event listeners
        this.setupDesktopIcons();
        this.setupTaskbar();
        this.setupStartMenu();
        this.setupNotificationCenter();
        this.setupContextMenu();
        this.setupSearch();
        this.setupSystemTray();
        this.updateClock();
        this.setupOverlay();
        
        // Update clock every second
        setInterval(() => this.updateClock(), 1000);

        // Load notifications
        this.loadNotifications();

        // Setup global keyboard shortcuts
        this.setupKeyboardShortcuts();
    }

    setupDesktopIcons() {
        const container = document.getElementById('desktopIcons');
        const desktopApps = ['explorer', 'about', 'projects', 'resume', 'contact', 'gallery', 'skills', 'recycle'];

        container.innerHTML = desktopApps.map(appName => {
            const app = this.apps.find(a => a.name === appName);
            return `
                <div class="desktop-icon" data-app="${app.name}" title="${app.title}">
                    <div class="icon-image">
                        <i class="fas ${app.icon} text-${app.color}-400"></i>
                    </div>
                    <span>${app.title}</span>
                </div>
            `;
        }).join('');

        // Setup event listeners
        container.querySelectorAll('.desktop-icon').forEach(icon => {
            // Double click to open
            icon.addEventListener('dblclick', (e) => {
                e.stopPropagation();
                this.openApp(icon.dataset.app);
            });

            // Single click to select
            icon.addEventListener('click', (e) => {
                e.stopPropagation();
                this.selectDesktopIcon(icon);
            });

            // Context menu
            icon.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.selectDesktopIcon(icon);
                this.showIconContextMenu(e.clientX, e.clientY, icon.dataset.app);
            });
        });

        // Deselect on desktop click
        document.getElementById('desktop').addEventListener('click', () => {
            this.deselectAllIcons();
        });
    }

    selectDesktopIcon(icon) {
        this.deselectAllIcons();
        icon.classList.add('selected');
    }

    deselectAllIcons() {
        document.querySelectorAll('.desktop-icon').forEach(i => i.classList.remove('selected'));
    }

    setupTaskbar() {
        // Start button
        document.getElementById('startBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleStartMenu();
        });

        // Pinned taskbar apps
        const taskbarApps = document.getElementById('taskbarApps');
        const pinnedApps = ['explorer', 'about', 'projects', 'gallery', 'contact'];

        taskbarApps.innerHTML = pinnedApps.map(appName => {
            const app = this.apps.find(a => a.name === appName);
            return `
                <button class="taskbar-app" data-app="${app.name}" title="${app.title}">
                    <i class="fas ${app.icon} text-${app.color}-400"></i>
                </button>
            `;
        }).join('');

        taskbarApps.querySelectorAll('.taskbar-app').forEach(btn => {
            btn.addEventListener('click', () => {
                this.openApp(btn.dataset.app);
            });
        });
    }

    setupStartMenu() {
        const pinnedContainer = document.getElementById('pinnedApps');
        const recommendedContainer = document.getElementById('recommendedItems');

        // Pinned apps
        pinnedContainer.innerHTML = this.apps.map(app => `
            <div class="start-app-item" data-app="${app.name}">
                <div class="start-app-icon bg-gradient-to-br from-${app.color}-500 to-${app.color}-600">
                    <i class="fas ${app.icon}"></i>
                </div>
                <span>${app.title}</span>
            </div>
        `).join('');

        pinnedContainer.querySelectorAll('.start-app-item').forEach(item => {
            item.addEventListener('click', () => {
                this.openApp(item.dataset.app);
                this.closeAllMenus();
            });
        });

        // Recommended items
        const recommended = [
            { icon: 'fa-file-code', title: 'Latest Project', time: '2 hours ago' },
            { icon: 'fa-image', title: 'Portfolio Images', time: 'Yesterday' }
        ];

        recommendedContainer.innerHTML = recommended.map(item => `
            <div class="recommended-item">
                <i class="fas ${item.icon} text-blue-400"></i>
                <div class="flex-1">
                    <div class="text-sm">${item.title}</div>
                    <div class="text-xs text-gray-400">${item.time}</div>
                </div>
            </div>
        `).join('');

        // All Apps button
        document.getElementById('allAppsBtn').addEventListener('click', () => {
            this.showAllApps();
        });

        // Back to pinned
        document.getElementById('backToPinned').addEventListener('click', () => {
            this.showPinnedApps();
        });

        // More recommended
        document.getElementById('moreRecommendedBtn').addEventListener('click', () => {
            window.showToast('No more items', 'info');
        });

        // User profile click
        document.getElementById('userProfile').addEventListener('click', () => {
            if (window.authSystem.isLoggedIn) {
                if (confirm('Logout from admin account?')) {
                    window.authSystem.logout();
                }
            } else {
                window.authSystem.showLoginModal();
            }
        });

        // Power button
        document.getElementById('powerBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.togglePowerMenu();
        });

        // Start search
        const startSearch = document.getElementById('startSearch');
        startSearch.addEventListener('input', (e) => {
            this.searchApps(e.target.value);
        });
    }

    showAllApps() {
        document.getElementById('startMenu').classList.add('hidden');
        document.getElementById('allAppsMenu').classList.remove('hidden');

        const container = document.getElementById('allAppsList');
        const categories = ['Portfolio', 'System'];

        container.innerHTML = categories.map(category => {
            const categoryApps = this.apps.filter(app => app.category === category);
            return `
                <div class="app-category">
                    <h4>${category}</h4>
                    ${categoryApps.map(app => `
                        <div class="app-list-item" data-app="${app.name}">
                            <div class="app-list-icon bg-gradient-to-br from-${app.color}-500 to-${app.color}-600">
                                <i class="fas ${app.icon}"></i>
                            </div>
                            <span>${app.title}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        }).join('');

        container.querySelectorAll('.app-list-item').forEach(item => {
            item.addEventListener('click', () => {
                this.openApp(item.dataset.app);
                this.showPinnedApps();
                this.closeAllMenus();
            });
        });
    }

    showPinnedApps() {
        document.getElementById('allAppsMenu').classList.add('hidden');
        document.getElementById('startMenu').classList.remove('hidden');
    }

    searchApps(query) {
        if (!query) {
            document.querySelectorAll('.start-app-item').forEach(item => {
                item.style.display = 'flex';
            });
            return;
        }

        const lowerQuery = query.toLowerCase();
        document.querySelectorAll('.start-app-item').forEach(item => {
            const appName = item.dataset.app;
            const app = this.apps.find(a => a.name === appName);
            if (app.title.toLowerCase().includes(lowerQuery)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    toggleStartMenu() {
        const startMenu = document.getElementById('startMenu');
        const startBtn = document.getElementById('startBtn');
        const isHidden = startMenu.classList.contains('hidden');

        this.closeAllMenus();

        if (isHidden) {
            startMenu.classList.remove('hidden');
            startBtn.classList.add('active');
            this.showOverlay();
        }
    }

    closeStartMenu() {
        document.getElementById('startMenu').classList.add('hidden');
        document.getElementById('allAppsMenu').classList.add('hidden');
        document.getElementById('startBtn').classList.remove('active');
        document.getElementById('startSearch').value = '';
        this.searchApps('');
    }

    togglePowerMenu() {
        const menu = document.getElementById('powerMenu');
        const isHidden = menu.classList.contains('hidden');

        this.closeAllMenus();

        if (isHidden) {
            menu.classList.remove('hidden');
            this.showOverlay();

            // Setup power options
            menu.querySelectorAll('.power-option').forEach(option => {
                option.onclick = () => {
                    const action = option.dataset.action;
                    this.handlePowerAction(action);
                };
            });
        }
    }

    handlePowerAction(action) {
        const actions = {
            sleep: () => {
                document.getElementById('desktop').style.filter = 'brightness(0)';
                window.showToast('Going to sleep...', 'info');
                setTimeout(() => {
                    document.getElementById('desktop').style.filter = 'brightness(1)';
                }, 2000);
            },
            shutdown: () => {
                document.body.innerHTML = '<div class="loading-screen"><div class="loading-content"><svg width="80" height="80" viewBox="0 0 24 24" fill="white" class="loading-icon mb-6"><path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/></svg><p class="text-white text-xl">Shutting down...</p></div></div>';
                setTimeout(() => location.reload(), 2000);
            },
            restart: () => {
                document.body.innerHTML = '<div class="loading-screen"><div class="loading-content"><svg width="80" height="80" viewBox="0 0 24 24" fill="white" class="loading-icon mb-6"><path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/></svg><p class="text-white text-xl">Restarting...</p></div></div>';
                setTimeout(() => location.reload(), 2000);
            }
        };

        this.closeAllMenus();
        if (actions[action]) actions[action]();
    }

    setupNotificationCenter() {
        const btn = document.getElementById('notificationBtn');
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleNotificationCenter();
        });

        // Clear all button
        document.getElementById('clearAllNotifications').addEventListener('click', () => {
            this.clearAllNotifications();
        });

        // Quick settings
        this.renderQuickSettings();

        // Brightness slider
        document.getElementById('brightnessSlider').addEventListener('input', (e) => {
            const value = e.target.value;
            document.getElementById('brightnessValue').textContent = value + '%';
            document.getElementById('desktop').style.filter = `brightness(${value}%)`;
        });

        // Volume slider
        document.getElementById('volumeSlider').addEventListener('input', (e) => {
            const value = e.target.value;
            document.getElementById('volumeValue').textContent = value + '%';
        });
    }

    renderQuickSettings() {
        const container = document.getElementById('quickSettingsGrid');
        container.innerHTML = this.quickSettings.map(setting => `
            <button class="quick-setting-btn ${setting.active ? 'active' : ''}" data-id="${setting.id}">
                <i class="fas ${setting.icon}"></i>
                <span>${setting.label}</span>
            </button>
        `).join('');

        container.querySelectorAll('.quick-setting-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const setting = this.quickSettings.find(s => s.id === id);
                setting.active = !setting.active;
                btn.classList.toggle('active');
                window.showToast(`${setting.label} ${setting.active ? 'enabled' : 'disabled'}`, 'info');
            });
        });
    }

    loadNotifications() {
        this.notifications = [
            { icon: 'fa-envelope', color: 'blue', title: 'New Message', message: 'Someone viewed your portfolio', time: '5 min ago' },
            { icon: 'fa-code', color: 'green', title: 'Project Updated', message: 'Latest changes deployed', time: '1 hour ago' },
            { icon: 'fa-star', color: 'yellow', title: 'Achievement', message: '50 projects completed!', time: '2 hours ago' }
        ];
        this.renderNotifications();
    }

    renderNotifications() {
        const container = document.getElementById('notificationsList');
        container.innerHTML = this.notifications.map((notif, index) => `
            <div class="notification-item" data-index="${index}">
                <i class="fas ${notif.icon} text-${notif.color}-400"></i>
                <div class="flex-1">
                    <div class="font-semibold text-sm">${notif.title}</div>
                    <div class="text-xs text-gray-400 mt-1">${notif.message}</div>
                    <div class="text-xs text-gray-500 mt-1">${notif.time}</div>
                </div>
            </div>
        `).join('');

        // Update badge
        const count = this.notifications.length;
        const badge = document.getElementById('notificationCount');
        if (count > 0) {
            badge.textContent = count;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }

    clearAllNotifications() {
        this.notifications = [];
        this.renderNotifications();
        window.showToast('✓ Notifications cleared', 'info');
    }

    toggleNotificationCenter() {
        const notifCenter = document.getElementById('notificationCenter');
        const isHidden = notifCenter.classList.contains('hidden');

        this.closeAllMenus();

        if (isHidden) {
            notifCenter.classList.remove('hidden');
            this.showOverlay();
        }
    }

    closeNotificationCenter() {
        document.getElementById('notificationCenter').classList.add('hidden');
    }

    setupSystemTray() {
        // Volume button
        document.getElementById('volumeBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleNotificationCenter();
        });

        // Network button
        document.getElementById('networkBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleNotificationCenter();
        });

        // Battery button
        document.getElementById('batteryBtn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleNotificationCenter();
        });

        // DateTime button
        document.getElementById('datetime').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleNotificationCenter();
        });
    }

    setupContextMenu() {
        // Desktop context menu
        document.getElementById('desktop').addEventListener('contextmenu', (e) => {
            if (e.target.id === 'desktop' || e.target.id === 'desktopIcons') {
                e.preventDefault();
                this.showDesktopContextMenu(e.clientX, e.clientY);
            }
        });
    }

    showDesktopContextMenu(x, y) {
        const items = [
            { icon: 'fa-sync-alt', text: 'Refresh', action: () => location.reload() },
            { divider: true },
            { 
                icon: 'fa-eye', 
                text: 'View', 
                submenu: [
                    { icon: 'fa-th-large', text: 'Large icons', action: () => window.showToast('View changed to large icons', 'info') },
                    { icon: 'fa-th', text: 'Medium icons', action: () => window.showToast('View changed to medium icons', 'info') },
                    { icon: 'fa-list', text: 'Small icons', action: () => window.showToast('View changed to small icons', 'info') }
                ]
            },
            { 
                icon: 'fa-sort', 
                text: 'Sort by', 
                submenu: [
                    { icon: 'fa-font', text: 'Name', action: () => window.showToast('Sorted by name', 'info') },
                    { icon: 'fa-hdd', text: 'Size', action: () => window.showToast('Sorted by size', 'info') },
                    { icon: 'fa-calendar', text: 'Date modified', action: () => window.showToast('Sorted by date', 'info') },
                    { icon: 'fa-file', text: 'Type', action: () => window.showToast('Sorted by type', 'info') }
                ]
            },
            { divider: true },
            { 
                icon: 'fa-plus', 
                text: 'New', 
                submenu: [
                    { icon: 'fa-folder', text: 'Folder', action: () => window.showToast('Creating new folder...', 'info') },
                    { icon: 'fa-file-alt', text: 'Text Document', action: () => window.showToast('Creating text document...', 'info') },
                    { icon: 'fa-file-code', text: 'HTML File', action: () => window.showToast('Creating HTML file...', 'info') }
                ]
            },
            { divider: true },
            { icon: 'fa-desktop', text: 'Display settings', action: () => this.openApp('settings') },
            { icon: 'fa-palette', text: 'Personalize', action: () => this.openApp('settings') },
            { divider: true },
            { icon: 'fa-image', text: 'Change Wallpaper', action: () => window.appsManager.changeWallpaper() }
        ];

        window.showContextMenu(x, y, items);
        this.showOverlay();
    }

    showIconContextMenu(x, y, appName) {
        const app = this.apps.find(a => a.name === appName);
        const items = [
            { icon: 'fa-folder-open', text: 'Open', action: () => this.openApp(appName) },
            { divider: true },
            { icon: 'fa-thumbtack', text: 'Pin to Start', action: () => window.showToast(`${app.title} pinned to Start`, 'success') },
            { divider: true },
            { icon: 'fa-info-circle', text: 'Properties', action: () => window.showToast('Properties: ' + app.title, 'info') }
        ];

        window.showContextMenu(x, y, items);
        this.showOverlay();
    }

    hideContextMenu() {
        const menu = document.getElementById('contextMenu');
        if (menu) {
            menu.classList.add('hidden');
        }
    }

    setupSearch() {
        const searchInput = document.getElementById('taskbarSearchInput');
        const searchContainer = document.getElementById('taskbarSearchContainer');
        
        searchInput.addEventListener('focus', () => {
            this.showSearchPanel();
        });

        searchInput.addEventListener('input', (e) => {
            this.performSearch(e.target.value);
        });

        searchContainer.addEventListener('click', () => {
            searchInput.focus();
        });
    }

    showSearchPanel() {
        const panel = document.getElementById('searchResultsPanel');
        this.closeAllMenus();
        panel.classList.remove('hidden');
        this.showOverlay();
    }

    performSearch(query) {
        const panel = document.getElementById('searchResultsPanel');
        const resultsList = document.getElementById('searchResultsList');
        
        if (!query) {
            resultsList.innerHTML = '<div class="text-sm text-gray-400 p-4">Type to search apps, files, and settings</div>';
            return;
        }

        const lowerQuery = query.toLowerCase();
        const results = this.apps.filter(app => 
            app.title.toLowerCase().includes(lowerQuery) ||
            app.category.toLowerCase().includes(lowerQuery)
        );

        if (results.length === 0) {
            resultsList.innerHTML = '<div class="text-sm text-gray-400 p-4">No results found</div>';
        } else {
            resultsList.innerHTML = results.map(app => `
                <div class="search-result-item" data-app="${app.name}">
                    <div class="search-result-icon">
                        <i class="fas ${app.icon} text-${app.color}-400"></i>
                    </div>
                    <div class="flex-1">
                        <div class="text-sm font-medium">${app.title}</div>
                        <div class="text-xs text-gray-500">${app.category}</div>
                    </div>
                </div>
            `).join('');

            resultsList.querySelectorAll('.search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    this.openApp(item.dataset.app);
                    this.closeAllMenus();
                    document.getElementById('taskbarSearchInput').value = '';
                    this.performSearch('');
                });
            });
        }

        panel.classList.remove('hidden');
    }

    setupOverlay() {
        const overlay = document.getElementById('overlay');
        overlay.addEventListener('click', () => {
            this.closeAllMenus();
        });
    }

    showOverlay() {
        document.getElementById('overlay').classList.remove('hidden');
    }

    hideOverlay() {
        document.getElementById('overlay').classList.add('hidden');
    }

    closeAllMenus() {
        this.closeStartMenu();
        this.closeNotificationCenter();
        this.hideContextMenu();
        document.getElementById('powerMenu').classList.add('hidden');
        document.getElementById('searchResultsPanel').classList.add('hidden');
        this.hideOverlay();
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl + Space to open start menu
            if (e.ctrlKey && e.code === 'Space') {
                e.preventDefault();
                this.toggleStartMenu();
            }

            // Escape - close menus
            if (e.key === 'Escape') {
                this.closeAllMenus();
            }

            // Ctrl + Alt + L - Lock/Login
            if (e.ctrlKey && e.altKey && e.key === 'l') {
                e.preventDefault();
                if (window.authSystem.isLoggedIn) {
                    if (confirm('Lock screen?')) {
                        window.authSystem.logout();
                    }
                } else {
                    window.authSystem.showLoginModal();
                }
            }
        });
    }

    updateClock() {
        const now = new Date();
        const time = now.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            minute: '2-digit',
            hour12: true 
        });
        const date = now.toLocaleDateString('en-US', { 
            month: 'numeric', 
            day: 'numeric', 
            year: 'numeric' 
        });

        document.querySelector('.time').textContent = time;
        document.querySelector('.date').textContent = date;
    }

    openApp(appName) {
        const app = this.apps.find(a => a.name === appName);
        if (!app) return;

        const config = {
            title: app.title,
            icon: app.icon,
            width: this.getAppWidth(appName),
            height: this.getAppHeight(appName)
        };

        const windowObj = window.windowManager.createWindow(appName, config);
        const content = window.appsManager.getAppContent(appName);
        
        const bodyEl = windowObj.element.querySelector('.window-body');
        bodyEl.innerHTML = content;
        
        window.appsManager.setupAppEventListeners(appName, bodyEl);
    }

    getAppWidth(appName) {
        const widths = {
            explorer: 900,
            about: 900,
            projects: 1100,
            resume: 950,
            contact: 800,
            gallery: 1000,
            skills: 900,
            settings: 900,
            recycle: 700
        };
        return widths[appName] || 800;
    }

    getAppHeight(appName) {
        const heights = {
            explorer: 600,
            about: 700,
            projects: 750,
            resume: 700,
            contact: 650,
            gallery: 700,
            skills: 600,
            settings: 650,
            recycle: 600
        };
        return heights[appName] || 600;
    }
}

// Global helper functions
window.showToast = function(message, type = 'info') {
    const toast = document.getElementById('toast');
    const icons = {
        success: 'fa-check-circle text-green-400',
        error: 'fa-exclamation-circle text-red-400',
        info: 'fa-info-circle text-blue-400',
        warning: 'fa-exclamation-triangle text-yellow-400'
    };

    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
    `;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
};

window.showContextMenu = function(x, y, items) {
    const menu = document.getElementById('contextMenu');
    
    const renderItems = (items) => {
        return items.map(item => {
            if (item.divider) {
                return '<div class="context-divider"></div>';
            }
            
            if (item.submenu) {
                return `
                    <div class="context-item">
                        ${item.icon ? `<i class="fas ${item.icon}"></i>` : '<span style="width:16px"></span>'}
                        <span>${item.text}</span>
                        <i class="fas fa-chevron-right submenu-icon"></i>
                        <div class="context-submenu">
                            ${renderItems(item.submenu)}
                        </div>
                    </div>
                `;
            }
            
            return `
                <div class="context-item" data-action="${item.text}">
                    ${item.icon ? `<i class="fas ${item.icon}"></i>` : '<span style="width:16px"></span>'}
                    <span>${item.text}</span>
                </div>
            `;
        }).join('');
    };

    menu.innerHTML = renderItems(items);
    
    // Position menu
    menu.style.left = x + 'px';
    menu.style.top = y + 'px';
    menu.classList.remove('hidden');

    // Ensure menu stays in viewport
    setTimeout(() => {
        const rect = menu.getBoundingClientRect();
        if (rect.right > window.innerWidth) {
            menu.style.left = (window.innerWidth - rect.width - 10) + 'px';
        }
        if (rect.bottom > window.innerHeight) {
            menu.style.top = (window.innerHeight - rect.height - 10) + 'px';
        }
    }, 0);

    // Add click handlers
    const findAction = (items, text) => {
        for (let item of items) {
            if (item.text === text && item.action) return item.action;
            if (item.submenu) {
                const found = findAction(item.submenu, text);
                if (found) return found;
            }
        }
        return null;
    };

    menu.querySelectorAll('.context-item[data-action]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            const action = findAction(items, item.dataset.action);
            if (action) {
                action();
            }
            menu.classList.add('hidden');
            window.app.hideOverlay();
        });
    });
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new Windows11App();
    console.log('✓ Windows 11 Portfolio loaded successfully!');
    console.log('✓ Login credentials: rakibalom / windowrakib');
});