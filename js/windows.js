// Window Management System
class WindowManager {
    constructor() {
        this.windows = [];
        this.zIndex = 100;
        this.currentWindowId = 0;
    }

    createWindow(appName, config) {
        const windowId = ++this.currentWindowId;
        
        // Check if window already exists
        const existing = this.windows.find(w => w.appName === appName && !w.minimized);
        if (existing) {
            this.focusWindow(existing.element);
            return existing;
        }

        const windowEl = document.createElement('div');
        windowEl.className = 'window active';
        windowEl.dataset.app = appName;
        windowEl.dataset.windowId = windowId;

        // Position window (cascade)
        const offset = this.windows.length * 30;
        const left = Math.min((window.innerWidth - config.width) / 2 + offset, window.innerWidth - config.width - 20);
        const top = Math.min((window.innerHeight - config.height - 48) / 2 + offset, window.innerHeight - config.height - 68);

        windowEl.style.width = `${config.width}px`;
        windowEl.style.height = `${config.height}px`;
        windowEl.style.left = `${Math.max(20, left)}px`;
        windowEl.style.top = `${Math.max(20, top)}px`;
        windowEl.style.zIndex = ++this.zIndex;

        // Create window structure
        windowEl.innerHTML = `
            <div class="window-header">
                <div class="window-title">
                    <i class="fas ${config.icon}"></i>
                    <span>${config.title}</span>
                </div>
                <div class="window-controls">
                    <button class="window-control minimize" title="Minimize">
                        <i class="fas fa-window-minimize"></i>
                    </button>
                    <button class="window-control maximize" title="Maximize">
                        <i class="fas fa-window-maximize"></i>
                    </button>
                    <button class="window-control close" title="Close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <div class="window-body" id="window-body-${windowId}"></div>
        `;

        // Add to DOM
        document.getElementById('windowsContainer').appendChild(windowEl);

        // Setup window controls
        this.setupWindowControls(windowEl);
        this.makeWindowDraggable(windowEl);
        this.makeWindowResizable(windowEl);

        // Create window object
        const windowObj = {
            id: windowId,
            appName,
            element: windowEl,
            minimized: false,
            maximized: false,
            config
        };

        this.windows.push(windowObj);
        this.updateTaskbar();

        return windowObj;
    }

    setupWindowControls(windowEl) {
        const minimizeBtn = windowEl.querySelector('.minimize');
        const maximizeBtn = windowEl.querySelector('.maximize');
        const closeBtn = windowEl.querySelector('.close');

        minimizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.minimizeWindow(windowEl);
        });

        maximizeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleMaximize(windowEl);
        });

        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.closeWindow(windowEl);
        });

        // Click to focus
        windowEl.addEventListener('mousedown', () => {
            this.focusWindow(windowEl);
        });

        // Double click header to maximize
        const header = windowEl.querySelector('.window-header');
        header.addEventListener('dblclick', () => {
            this.toggleMaximize(windowEl);
        });
    }

    makeWindowDraggable(windowEl) {
        const header = windowEl.querySelector('.window-header');
        let isDragging = false;
        let currentX, currentY, initialX, initialY;

        header.addEventListener('mousedown', (e) => {
            if (e.target.closest('.window-controls')) return;
            if (windowEl.classList.contains('maximized')) return;

            isDragging = true;
            initialX = e.clientX - windowEl.offsetLeft;
            initialY = e.clientY - windowEl.offsetTop;
            this.focusWindow(windowEl);
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            e.preventDefault();
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;

            // Keep in bounds
            currentX = Math.max(0, Math.min(currentX, window.innerWidth - windowEl.offsetWidth));
            currentY = Math.max(0, Math.min(currentY, window.innerHeight - windowEl.offsetHeight - 48));

            windowEl.style.left = `${currentX}px`;
            windowEl.style.top = `${currentY}px`;
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    makeWindowResizable(windowEl) {
        const resizer = document.createElement('div');
        resizer.className = 'window-resizer';
        resizer.style.cssText = 'position: absolute; right: 0; bottom: 0; width: 20px; height: 20px; cursor: nwse-resize; z-index: 10;';
        windowEl.appendChild(resizer);

        let isResizing = false;
        let originalWidth, originalHeight, originalX, originalY, originalMouseX, originalMouseY;

        resizer.addEventListener('mousedown', (e) => {
            e.stopPropagation();
            isResizing = true;
            originalWidth = windowEl.offsetWidth;
            originalHeight = windowEl.offsetHeight;
            originalX = windowEl.offsetLeft;
            originalY = windowEl.offsetTop;
            originalMouseX = e.clientX;
            originalMouseY = e.clientY;
        });

        document.addEventListener('mousemove', (e) => {
            if (!isResizing) return;

            const width = originalWidth + (e.clientX - originalMouseX);
            const height = originalHeight + (e.clientY - originalMouseY);

            if (width > 400) {
                windowEl.style.width = width + 'px';
            }
            if (height > 300) {
                windowEl.style.height = height + 'px';
            }
        });

        document.addEventListener('mouseup', () => {
            isResizing = false;
        });
    }

    focusWindow(windowEl) {
        document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
        windowEl.classList.add('active');
        windowEl.style.zIndex = ++this.zIndex;
    }

    minimizeWindow(windowEl) {
        windowEl.classList.add('minimized');
        const windowId = parseInt(windowEl.dataset.windowId);
        const windowObj = this.windows.find(w => w.id === windowId);
        if (windowObj) windowObj.minimized = true;
        this.updateTaskbar();
    }

    toggleMaximize(windowEl) {
        windowEl.classList.toggle('maximized');
        const windowId = parseInt(windowEl.dataset.windowId);
        const windowObj = this.windows.find(w => w.id === windowId);
        if (windowObj) windowObj.maximized = !windowObj.maximized;
    }

    closeWindow(windowEl) {
        windowEl.style.animation = 'windowClose 0.2s ease-out';
        setTimeout(() => {
            windowEl.remove();
            const windowId = parseInt(windowEl.dataset.windowId);
            this.windows = this.windows.filter(w => w.id !== windowId);
            this.updateTaskbar();
        }, 200);
    }

    updateTaskbar() {
        const taskbarApps = document.getElementById('taskbarApps');
        
        // Clear existing dynamic apps
        const dynamicApps = taskbarApps.querySelectorAll('.taskbar-app.dynamic');
        dynamicApps.forEach(app => app.remove());

        // Add running apps
        this.windows.forEach(windowObj => {
            const existing = taskbarApps.querySelector(`[data-app="${windowObj.appName}"]`);
            if (!existing) {
                const btn = document.createElement('button');
                btn.className = 'taskbar-app dynamic';
                btn.dataset.app = windowObj.appName;
                btn.innerHTML = `<i class="fas ${windowObj.config.icon}"></i>`;
                btn.title = windowObj.config.title;
                
                btn.addEventListener('click', () => {
                    if (windowObj.minimized) {
                        windowObj.element.classList.remove('minimized');
                        windowObj.minimized = false;
                        this.focusWindow(windowObj.element);
                    } else if (windowObj.element.classList.contains('active')) {
                        this.minimizeWindow(windowObj.element);
                    } else {
                        this.focusWindow(windowObj.element);
                    }
                    this.updateTaskbar();
                });
                
                taskbarApps.appendChild(btn);
            }
            
            // Update active state
            const btn = taskbarApps.querySelector(`[data-app="${windowObj.appName}"]`);
            if (btn) {
                if (!windowObj.minimized) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            }
        });
    }

    refreshAllWindows() {
        this.windows.forEach(windowObj => {
            if (window.appsManager) {
                const content = window.appsManager.getAppContent(windowObj.appName);
                const bodyEl = windowObj.element.querySelector('.window-body');
                if (bodyEl && content) {
                    bodyEl.innerHTML = content;
                    window.appsManager.setupAppEventListeners(windowObj.appName, bodyEl);
                }
            }
        });
    }
}

// Initialize window manager
window.windowManager = new WindowManager();