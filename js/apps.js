// Apps Manager - All Applications Content and Logic
class AppsManager {
    constructor() {
        this.portfolioData = this.loadPortfolioData();
        this.galleryImages = this.loadGalleryImages();
        this.explorerFiles = this.loadExplorerFiles();
        this.recycleBin = this.loadRecycleBin();
        this.currentFolder = null;
        this.folderHistory = [];
    }

    loadPortfolioData() {
        const saved = localStorage.getItem('win11_portfolio_data');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return {
            name: 'Rakib Alom',
            title: 'Web Developer & SEO Specialist',
            avatar: 'RA',
            email: 'rakib.alom@example.com',
            phone: '+1 (234) 567-8900',
            location: 'Your City, Country',
            bio: 'Passionate Web Developer and SEO Specialist with 5+ years of experience creating modern, responsive websites and optimizing them for search engines.',
            skills: [
                { name: 'HTML/CSS', level: 95, color: 'orange' },
                { name: 'JavaScript', level: 90, color: 'yellow' },
                { name: 'React', level: 85, color: 'blue' },
                { name: 'Node.js', level: 80, color: 'green' },
                { name: 'SEO', level: 95, color: 'purple' },
                { name: 'WordPress', level: 88, color: 'blue' }
            ],
            experience: [
                {
                    title: 'Senior Web Developer',
                    company: 'Tech Solutions Inc.',
                    period: '2022 - Present',
                    description: 'Leading web development projects and mentoring junior developers.'
                },
                {
                    title: 'SEO Specialist',
                    company: 'Digital Marketing Agency',
                    period: '2020 - 2022',
                    description: 'Managed SEO campaigns for 15+ clients across various industries.'
                }
            ],
            projects: [
                {
                    id: 1,
                    title: 'E-Commerce Platform',
                    category: 'web',
                    description: 'Full-stack e-commerce solution with payment integration',
                    tech: ['React', 'Node.js', 'MongoDB'],
                    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
                    url: 'https://example.com'
                },
                {
                    id: 2,
                    title: 'SEO Campaign',
                    category: 'seo',
                    description: 'Increased organic traffic by 300%',
                    tech: ['SEO', 'Analytics', 'Content'],
                    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
                    url: 'https://example.com'
                },
                {
                    id: 3,
                    title: 'Mobile App UI',
                    category: 'design',
                    description: 'Modern fitness app interface design',
                    tech: ['Figma', 'UI/UX', 'Mobile'],
                    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
                    url: 'https://example.com'
                }
            ],
            social: {
                linkedin: 'https://linkedin.com/in/rakibalom',
                github: 'https://github.com/rakibalom',
                twitter: 'https://twitter.com/rakibalom',
                instagram: 'https://instagram.com/rakibalom'
            }
        };
    }

    savePortfolioData() {
        localStorage.setItem('win11_portfolio_data', JSON.stringify(this.portfolioData));
    }

    loadGalleryImages() {
        const saved = localStorage.getItem('win11_gallery');
        return saved ? JSON.parse(saved) : [];
    }

    saveGalleryImages() {
        localStorage.setItem('win11_gallery', JSON.stringify(this.galleryImages));
    }

    loadExplorerFiles() {
        const saved = localStorage.getItem('win11_explorer_files');
        if (saved) {
            return JSON.parse(saved);
        }
        
        return [
            { 
                name: 'Projects', 
                type: 'folder', 
                icon: 'fa-folder', 
                color: 'yellow', 
                items: [
                    { name: 'Website.html', type: 'html', icon: 'fa-file-code', color: 'blue', content: '<h1>My Website</h1>' },
                    { name: 'App.js', type: 'js', icon: 'fa-file-code', color: 'yellow', content: '// JavaScript code' }
                ]
            },
            { 
                name: 'Documents', 
                type: 'folder', 
                icon: 'fa-folder', 
                color: 'yellow', 
                items: [
                    { name: 'Notes.txt', type: 'txt', icon: 'fa-file-alt', color: 'gray', content: 'My notes...' }
                ]
            },
            { 
                name: 'Images', 
                type: 'folder', 
                icon: 'fa-folder', 
                color: 'yellow', 
                items: [] 
            },
            { name: 'Resume.pdf', type: 'pdf', icon: 'fa-file-pdf', color: 'red' },
            { name: 'Cover Letter.pdf', type: 'pdf', icon: 'fa-file-pdf', color: 'red' },
            { name: 'Portfolio.html', type: 'html', icon: 'fa-file-code', color: 'blue', content: '<h1>Portfolio</h1>' }
        ];
    }

    saveExplorerFiles() {
        localStorage.setItem('win11_explorer_files', JSON.stringify(this.explorerFiles));
    }

    loadRecycleBin() {
        const saved = localStorage.getItem('win11_recycle_bin');
        return saved ? JSON.parse(saved) : [];
    }

    saveRecycleBin() {
        localStorage.setItem('win11_recycle_bin', JSON.stringify(this.recycleBin));
    }

    getAppContent(appName) {
        const methods = {
            'about': () => this.getAboutContent(),
            'projects': () => this.getProjectsContent(),
            'resume': () => this.getResumeContent(),
            'contact': () => this.getContactContent(),
            'gallery': () => this.getGalleryContent(),
            'skills': () => this.getSkillsContent(),
            'explorer': () => this.getExplorerContent(),
            'settings': () => this.getSettingsContent(),
            'recycle': () => this.getRecycleContent()
        };

        return methods[appName] ? methods[appName]() : '<div class="p-8">App not found</div>';
    }

    getAboutContent() {
        const isAdmin = window.authSystem?.isLoggedIn;
        const data = this.portfolioData;

        return `
            <div class="p-8 overflow-auto h-full">
                <div class="max-w-4xl mx-auto">
                    ${isAdmin ? `
                        <div class="mb-4 flex justify-end">
                            <button class="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-md text-sm transition" onclick="appsManager.editAbout()">
                                <i class="fas fa-edit mr-2"></i>Edit Profile
                            </button>
                        </div>
                    ` : ''}
                    
                    <div class="flex flex-col md:flex-row items-center gap-8 mb-8">
                        <div class="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-4xl font-bold flex-shrink-0 shadow-2xl">
                            ${data.avatar}
                        </div>
                        <div class="flex-1 text-center md:text-left">
                            <h1 class="text-4xl font-bold mb-2">${data.name}</h1>
                            <p class="text-xl text-gray-400 mb-4">${data.title}</p>
                            <div class="flex gap-2 flex-wrap justify-center md:justify-start">
                                ${data.skills.map(skill => `
                                    <span class="px-3 py-1 bg-${skill.color}-500/20 text-${skill.color}-400 rounded-full text-sm">${skill.name}</span>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white/5 p-6 rounded-lg border border-white/10">
                            <h3 class="text-xl font-bold mb-3 flex items-center">
                                <i class="fas fa-user-tie mr-3 text-blue-400"></i>
                                About Me
                            </h3>
                            <p class="text-gray-300 leading-relaxed">${data.bio}</p>
                        </div>
                        
                        <div class="bg-white/5 p-6 rounded-lg border border-white/10">
                            <h3 class="text-xl font-bold mb-3 flex items-center">
                                <i class="fas fa-briefcase mr-3 text-green-400"></i>
                                Experience
                            </h3>
                            <div class="space-y-3">
                                ${data.experience.map(exp => `
                                    <div>
                                        <div class="font-semibold">${exp.title}</div>
                                        <div class="text-sm text-gray-400">${exp.company} | ${exp.period}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div class="bg-white/5 p-6 rounded-lg md:col-span-2 border border-white/10">
                            <h3 class="text-xl font-bold mb-4 flex items-center">
                                <i class="fas fa-trophy mr-3 text-yellow-400"></i>
                                Achievements
                            </h3>
                            <div class="grid grid-cols-3 gap-4 text-center">
                                <div class="p-4 bg-white/5 rounded-lg">
                                    <div class="text-3xl font-bold text-blue-400">${data.projects.length}+</div>
                                    <div class="text-sm text-gray-400">Projects</div>
                                </div>
                                <div class="p-4 bg-white/5 rounded-lg">
                                    <div class="text-3xl font-bold text-green-400">30+</div>
                                    <div class="text-sm text-gray-400">Clients</div>
                                </div>
                                <div class="p-4 bg-white/5 rounded-lg">
                                    <div class="text-3xl font-bold text-purple-400">5+</div>
                                    <div class="text-sm text-gray-400">Years</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getProjectsContent() {
        const isAdmin = window.authSystem?.isLoggedIn;
        const projects = this.portfolioData.projects;

        return `
            <div class="h-full flex flex-col">
                <div class="p-4 border-b border-gray-700 bg-white/5">
                    <div class="flex gap-2 flex-wrap items-center">
                        <button class="px-4 py-2 bg-blue-500 text-white rounded-md text-sm hover:bg-blue-600 project-filter active transition" data-filter="all">
                            All
                        </button>
                        <button class="px-4 py-2 bg-gray-700 text-white rounded-md text-sm hover:bg-gray-600 project-filter transition" data-filter="web">
                            Web Dev
                        </button>
                        <button class="px-4 py-2 bg-gray-700 text-white rounded-md text-sm hover:bg-gray-600 project-filter transition" data-filter="seo">
                            SEO
                        </button>
                        <button class="px-4 py-2 bg-gray-700 text-white rounded-md text-sm hover:bg-gray-600 project-filter transition" data-filter="design">
                            Design
                        </button>
                        ${isAdmin ? `
                            <button class="ml-auto px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md text-sm transition" onclick="appsManager.addNewProject()">
                                <i class="fas fa-plus mr-2"></i>Add Project
                            </button>
                        ` : ''}
                    </div>
                </div>
                <div class="flex-1 overflow-auto p-6">
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" id="projectsGrid">
                        ${projects.map(project => `
                            <div class="bg-white/5 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all project-card border border-white/10" data-category="${project.category}" data-id="${project.id}">
                                <div class="h-40 bg-cover bg-center" style="background-image: url('${project.image}')"></div>
                                <div class="p-4">
                                    <h3 class="font-bold mb-2">${project.title}</h3>
                                    <p class="text-sm text-gray-400 mb-3">${project.description}</p>
                                    <div class="flex gap-2 flex-wrap mb-3">
                                        ${project.tech.map(t => `<span class="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded">${t}</span>`).join('')}
                                    </div>
                                    <div class="flex gap-2">
                                        <button class="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-md text-sm transition" onclick="appsManager.viewProject(${project.id})">
                                            <i class="fas fa-eye mr-2"></i>View
                                        </button>
                                        ${isAdmin ? `
                                            <button class="px-3 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-md text-sm transition" onclick="appsManager.editProject(${project.id})">
                                                <i class="fas fa-edit"></i>
                                            </button>
                                            <button class="px-3 py-2 bg-red-500 hover:bg-red-600 rounded-md text-sm transition" onclick="appsManager.deleteProject(${project.id})">
                                                <i class="fas fa-trash"></i>
                                            </button>
                                        ` : ''}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getGalleryContent() {
        const isAdmin = window.authSystem?.isLoggedIn;
        const images = this.galleryImages;

        return `
            <div class="h-full flex flex-col">
                <div class="p-4 border-b border-gray-700 bg-white/5">
                    <div class="flex gap-2 items-center">
                        ${isAdmin ? `
                            <label class="px-4 py-2 bg-blue-500 text-white rounded-md text-sm hover:bg-blue-600 cursor-pointer transition">
                                <i class="fas fa-upload mr-2"></i>Upload Images
                                <input type="file" id="galleryUpload" accept="image/*,video/*" multiple class="hidden">
                            </label>
                        ` : ''}
                        <span class="text-sm text-gray-400" id="galleryCount">${images.length} items</span>
                    </div>
                </div>
                <div class="flex-1 overflow-auto p-6">
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4" id="galleryGrid">
                        ${images.length === 0 ? `
                            <div class="text-center text-gray-400 col-span-full py-12">
                                <i class="fas fa-images text-6xl mb-4 opacity-50"></i>
                                <p>No images yet. ${isAdmin ? 'Upload some images to get started.' : ''}</p>
                            </div>
                        ` : images.map((img, index) => `
                            <div class="relative group cursor-pointer gallery-item rounded-lg overflow-hidden border border-white/10 hover:border-blue-500 transition" data-index="${index}" ondblclick="appsManager.openImageViewer(${index})">
                                ${img.type?.startsWith('video') ? `
                                    <video src="${img.url}" class="w-full h-48 object-cover"></video>
                                    <div class="absolute inset-0 flex items-center justify-center bg-black/30">
                                        <i class="fas fa-play text-white text-3xl"></i>
                                    </div>
                                ` : `
                                    <img src="${img.url}" alt="${img.name}" class="w-full h-48 object-cover">
                                `}
                                <div class="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition">
                                    <div class="text-xs text-white truncate">${img.name}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getExplorerContent() {
        const isAdmin = window.authSystem?.isLoggedIn;
        const currentFiles = this.currentFolder ? this.currentFolder.items : this.explorerFiles;
        const breadcrumb = this.getFolderBreadcrumb();

        return `
            <div class="h-full flex flex-col">
                <div class="p-3 border-b border-gray-700 bg-white/5 flex items-center gap-2 flex-wrap">
                    <button class="px-3 py-2 hover:bg-white/10 rounded transition ${this.folderHistory.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}" onclick="appsManager.goBackFolder()" title="Back">
                        <i class="fas fa-arrow-left"></i>
                    </button>
                    <button class="px-3 py-2 hover:bg-white/10 rounded transition" onclick="appsManager.goUpFolder()" title="Up">
                        <i class="fas fa-arrow-up"></i>
                    </button>
                    <div class="flex-1 px-4 py-2 bg-white/5 rounded text-sm flex items-center min-w-0">
                        <i class="fas fa-folder mr-2 text-yellow-400 flex-shrink-0"></i>
                        <span class="truncate">${breadcrumb}</span>
                    </div>
                    ${isAdmin ? `
                        <button class="px-3 py-2 bg-blue-500 hover:bg-blue-600 rounded transition text-sm whitespace-nowrap" onclick="appsManager.showCreateFileDialog()">
                            <i class="fas fa-plus mr-2"></i>New
                        </button>
                    ` : ''}
                </div>
                <div class="flex-1 p-6 overflow-auto">
                    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4" id="explorerGrid">
                        ${currentFiles.length === 0 ? `
                            <div class="col-span-full text-center text-gray-400 py-12">
                                <i class="fas fa-folder-open text-6xl mb-4 opacity-50"></i>
                                <p>This folder is empty</p>
                            </div>
                        ` : currentFiles.map((file, index) => `
                            <div class="flex flex-col items-center p-4 hover:bg-white/5 rounded-lg cursor-pointer transition explorer-item border border-transparent hover:border-white/20" 
                                 data-index="${index}"
                                 ondblclick="appsManager.openExplorerItem(${index})"
                                 oncontextmenu="appsManager.showExplorerContextMenu(event, ${index})">
                                <i class="fas ${file.icon} text-5xl text-${file.color}-400 mb-2"></i>
                                <span class="text-sm text-center break-all">${file.name}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getRecycleContent() {
        const isAdmin = window.authSystem?.isLoggedIn;
        const items = this.recycleBin;

        return `
            <div class="h-full flex flex-col">
                <div class="p-4 border-b border-gray-700 bg-white/5">
                    <div class="flex items-center justify-between">
                        <h2 class="text-lg font-bold">Recycle Bin</h2>
                        ${items.length > 0 && isAdmin ? `
                            <div class="flex gap-2">
                                <button class="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-md text-sm transition" onclick="appsManager.restoreAllFromRecycle()">
                                    <i class="fas fa-undo mr-2"></i>Restore All
                                </button>
                                <button class="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-md text-sm transition" onclick="appsManager.emptyRecycleBin()">
                                    <i class="fas fa-trash mr-2"></i>Empty Recycle Bin
                                </button>
                            </div>
                        ` : ''}
                    </div>
                </div>
                <div class="flex-1 overflow-auto p-6">
                    ${items.length === 0 ? `
                        <div class="h-full flex flex-col items-center justify-center text-center text-gray-400">
                            <i class="fas fa-trash text-6xl mb-4 opacity-50"></i>
                            <h3 class="text-xl font-bold mb-2">Recycle Bin is empty</h3>
                            <p class="text-sm">Deleted items will appear here</p>
                        </div>
                    ` : `
                        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            ${items.map((item, index) => `
                                <div class="flex flex-col items-center p-4 hover:bg-white/5 rounded-lg cursor-pointer transition border border-transparent hover:border-white/20" 
                                     oncontextmenu="appsManager.showRecycleContextMenu(event, ${index})">
                                    <i class="fas ${item.icon} text-5xl text-${item.color}-400 mb-2 opacity-50"></i>
                                    <span class="text-sm text-center break-all text-gray-400">${item.name}</span>
                                    <span class="text-xs text-gray-500 mt-1">${new Date(item.deletedAt).toLocaleDateString()}</span>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            </div>
        `;
    }

    getContactContent() {
        const isAdmin = window.authSystem?.isLoggedIn;
        const data = this.portfolioData;

        return `
            <div class="p-8 overflow-auto h-full">
                <div class="max-w-2xl mx-auto">
                    ${isAdmin ? `
                        <div class="mb-4 flex justify-end">
                            <button class="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-md text-sm transition" onclick="appsManager.editContact()">
                                <i class="fas fa-edit mr-2"></i>Edit Contact Info
                            </button>
                        </div>
                    ` : ''}
                    
                    <h2 class="text-3xl font-bold mb-6 text-center">Get In Touch</h2>
                    
                    <form class="space-y-4 mb-8" id="contactForm">
                        <div>
                            <label class="block text-sm font-medium mb-2">Name</label>
                            <input type="text" name="name" class="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg focus:border-blue-500 outline-none transition" placeholder="Your Name" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">Email</label>
                            <input type="email" name="email" class="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg focus:border-blue-500 outline-none transition" placeholder="your@email.com" required>
                        </div>
                        <div>
                            <label class="block text-sm font-medium mb-2">Message</label>
                            <textarea name="message" rows="5" class="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg focus:border-blue-500 outline-none transition" placeholder="Your message..." required></textarea>
                        </div>
                        <button type="submit" class="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg font-medium transition">
                            <i class="fas fa-paper-plane mr-2"></i>Send Message
                        </button>
                    </form>
                    
                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <a href="mailto:${data.email}" class="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition border border-white/10">
                            <i class="fas fa-envelope text-2xl text-blue-400"></i>
                            <div>
                                <div class="font-semibold">Email</div>
                                <div class="text-sm text-gray-400">${data.email}</div>
                            </div>
                        </a>
                        <a href="tel:${data.phone}" class="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition border border-white/10">
                            <i class="fas fa-phone text-2xl text-green-400"></i>
                            <div>
                                <div class="font-semibold">Phone</div>
                                <div class="text-sm text-gray-400">${data.phone}</div>
                            </div>
                        </a>
                    </div>
                    
                    <div class="grid grid-cols-2 gap-3">
                        <a href="${data.social.linkedin}" target="_blank" class="flex flex-col items-center gap-2 p-4 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
                            <i class="fab fa-linkedin text-2xl"></i>
                            <span class="text-sm">LinkedIn</span>
                        </a>
                        <a href="${data.social.github}" target="_blank" class="flex flex-col items-center gap-2 p-4 bg-gray-800 hover:bg-gray-900 rounded-lg transition">
                            <i class="fab fa-github text-2xl"></i>
                            <span class="text-sm">GitHub</span>
                        </a>
                        <a href="${data.social.twitter}" target="_blank" class="flex flex-col items-center gap-2 p-4 bg-blue-500 hover:bg-blue-600 rounded-lg transition">
                            <i class="fab fa-twitter text-2xl"></i>
                            <span class="text-sm">Twitter</span>
                        </a>
                        <a href="${data.social.instagram}" target="_blank" class="flex flex-col items-center gap-2 p-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-lg transition">
                            <i class="fab fa-instagram text-2xl"></i>
                            <span class="text-sm">Instagram</span>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    getResumeContent() {
        const data = this.portfolioData;

        return `
            <div class="p-8 overflow-auto h-full">
                <div class="max-w-4xl mx-auto">
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="text-3xl font-bold">Resume</h2>
                        <button class="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition" onclick="appsManager.downloadResume()">
                            <i class="fas fa-download mr-2"></i>Download PDF
                        </button>
                    </div>
                    
                    <div class="space-y-8">
                        <div>
                            <h3 class="text-2xl font-bold mb-4 pb-2 border-b-2 border-blue-500">Professional Summary</h3>
                            <p class="text-gray-300 leading-relaxed">${data.bio}</p>
                        </div>
                        
                        <div>
                            <h3 class="text-2xl font-bold mb-4 pb-2 border-b-2 border-blue-500">Skills</h3>
                            <div class="grid md:grid-cols-2 gap-4">
                                ${data.skills.map(skill => `
                                    <div>
                                        <div class="flex justify-between mb-2">
                                            <span class="font-medium">${skill.name}</span>
                                            <span class="text-gray-400">${skill.level}%</span>
                                        </div>
                                        <div class="w-full bg-gray-700 rounded-full h-2">
                                            <div class="bg-${skill.color}-500 h-2 rounded-full transition-all duration-500" style="width: ${skill.level}%"></div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        
                        <div>
                            <h3 class="text-2xl font-bold mb-4 pb-2 border-b-2 border-blue-500">Experience</h3>
                            <div class="space-y-6">
                                ${data.experience.map(exp => `
                                    <div class="bg-white/5 p-6 rounded-lg border-l-4 border-blue-500">
                                        <div class="flex justify-between items-start mb-3 flex-wrap gap-2">
                                            <div>
                                                <h4 class="text-xl font-bold">${exp.title}</h4>
                                                <p class="text-gray-400">${exp.company}</p>
                                            </div>
                                            <span class="text-sm text-gray-500 bg-gray-700 px-3 py-1 rounded-full">${exp.period}</span>
                                        </div>
                                        <p class="text-gray-300">${exp.description}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getSkillsContent() {
        const data = this.portfolioData;

        return `
            <div class="p-8 overflow-auto h-full">
                <div class="max-w-4xl mx-auto">
                    <h2 class="text-3xl font-bold mb-8 text-center">Technical Skills</h2>
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${data.skills.map(skill => `
                            <div class="bg-white/5 p-6 rounded-lg hover:bg-white/10 transition-all border border-${skill.color}-500/30 hover:border-${skill.color}-500">
                                <div class="flex items-center justify-between mb-4">
                                    <h3 class="text-xl font-bold">${skill.name}</h3>
                                    <span class="text-2xl font-bold text-${skill.color}-400">${skill.level}%</span>
                                </div>
                                <div class="w-full bg-gray-700 rounded-full h-3">
                                    <div class="bg-${skill.color}-500 h-3 rounded-full transition-all duration-1000" style="width: ${skill.level}%"></div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getSettingsContent() {
        return `
            <div class="h-full flex flex-col md:flex-row">
                <div class="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-700 p-4">
                    <div class="space-y-1">
                        <div class="px-4 py-3 bg-white/10 rounded-md cursor-pointer settings-tab active" data-tab="appearance">
                            <i class="fas fa-palette mr-3"></i>Appearance
                        </div>
                        <div class="px-4 py-3 hover:bg-white/5 rounded-md cursor-pointer settings-tab" data-tab="profile">
                            <i class="fas fa-user mr-3"></i>Profile
                        </div>
                        <div class="px-4 py-3 hover:bg-white/5 rounded-md cursor-pointer settings-tab" data-tab="notifications">
                            <i class="fas fa-bell mr-3"></i>Notifications
                        </div>
                        <div class="px-4 py-3 hover:bg-white/5 rounded-md cursor-pointer settings-tab" data-tab="privacy">
                            <i class="fas fa-lock mr-3"></i>Privacy
                        </div>
                        <div class="px-4 py-3 hover:bg-white/5 rounded-md cursor-pointer settings-tab" data-tab="about">
                            <i class="fas fa-info-circle mr-3"></i>About
                        </div>
                    </div>
                </div>
                <div class="flex-1 p-6 overflow-auto" id="settingsContent">
                    ${this.getSettingsTabContent('appearance')}
                </div>
            </div>
        `;
    }

    getSettingsTabContent(tab) {
        const contents = {
            'appearance': `
                <h2 class="text-2xl font-bold mb-6">Appearance Settings</h2>
                <div class="space-y-6">
                    <div>
                        <h3 class="font-semibold mb-3">Wallpaper</h3>
                        <button class="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-md transition" onclick="appsManager.changeWallpaper()">
                            <i class="fas fa-image mr-2"></i>Change Wallpaper
                        </button>
                    </div>
                    <div>
                        <h3 class="font-semibold mb-3">Theme</h3>
                        <div class="grid grid-cols-3 gap-3">
                            <button class="theme-option p-4 border-2 border-blue-500 rounded-lg bg-white/5 hover:bg-white/10 transition">
                                <div class="w-full h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded mb-2"></div>
                                <span class="text-sm">Default</span>
                            </button>
                            <button class="theme-option p-4 border-2 border-transparent hover:border-gray-500 rounded-lg bg-white/5 hover:bg-white/10 transition">
                                <div class="w-full h-20 bg-gradient-to-br from-gray-800 to-gray-900 rounded mb-2"></div>
                                <span class="text-sm">Dark</span>
                            </button>
                            <button class="theme-option p-4 border-2 border-transparent hover:border-green-500 rounded-lg bg-white/5 hover:bg-white/10 transition">
                                <div class="w-full h-20 bg-gradient-to-br from-green-500 to-teal-500 rounded mb-2"></div>
                                <span class="text-sm">Nature</span>
                            </button>
                        </div>
                    </div>
                </div>
            `,
            'profile': `
                <h2 class="text-2xl font-bold mb-6">Profile Settings</h2>
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium mb-2">Name</label>
                        <input type="text" value="${this.portfolioData.name}" class="w-full px-4 py-2 bg-white/5 border border-gray-600 rounded-md outline-none focus:border-blue-500 transition">
                    </div>
                    <div>
                        <label class="block text-sm font-medium mb-2">Title</label>
                        <input type="text" value="${this.portfolioData.title}" class="w-full px-4 py-2 bg-white/5 border border-gray-600 rounded-md outline-none focus:border-blue-500 transition">
                    </div>
                    <button class="px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-md transition">Save Changes</button>
                </div>
            `,
            'notifications': `
                <h2 class="text-2xl font-bold mb-6">Notification Settings</h2>
                <div class="space-y-4">
                    <label class="flex items-center gap-3 cursor-pointer p-3 hover:bg-white/5 rounded-lg transition">
                        <input type="checkbox" checked class="form-checkbox w-5 h-5">
                        <span>Enable notifications</span>
                    </label>
                    <label class="flex items-center gap-3 cursor-pointer p-3 hover:bg-white/5 rounded-lg transition">
                        <input type="checkbox" checked class="form-checkbox w-5 h-5">
                        <span>Show notification badges</span>
                    </label>
                    <label class="flex items-center gap-3 cursor-pointer p-3 hover:bg-white/5 rounded-lg transition">
                        <input type="checkbox" class="form-checkbox w-5 h-5">
                        <span>Play sound</span>
                    </label>
                </div>
            `,
            'privacy': `
                <h2 class="text-2xl font-bold mb-6">Privacy Settings</h2>
                <div class="space-y-4">
                    <div class="bg-white/5 p-4 rounded-lg border border-white/10">
                        <h3 class="font-semibold mb-2">Data Storage</h3>
                        <p class="text-sm text-gray-400">This portfolio stores data locally in your browser's localStorage. No data is sent to external servers.</p>
                    </div>
                    <button class="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-md transition" onclick="appsManager.clearAllData()">
                        <i class="fas fa-trash mr-2"></i>Clear All Data
                    </button>
                </div>
            `,
            'about': `
                <h2 class="text-2xl font-bold mb-6">About</h2>
                <div class="space-y-4">
                    <div class="bg-white/5 p-6 rounded-lg text-center border border-white/10">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="white" class="mx-auto mb-4">
                            <path d="M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 0h8v8h-8v-8z"/>
                        </svg>
                        <h3 class="text-xl font-bold mb-2">Windows 11 Portfolio</h3>
                        <p class="text-gray-400 mb-2">Version 1.0.0</p>
                        <p class="text-sm text-gray-500 mt-4">Created by Rakib Alom</p>
                        <p class="text-xs text-gray-600 mt-2">Web Developer & SEO Specialist</p>
                    </div>
                </div>
            `
        };

        return contents[tab] || '';
    }

    // Event Listeners Setup
    setupAppEventListeners(appName, container) {
        if (appName === 'projects') {
            this.setupProjectFilters(container);
        } else if (appName === 'gallery') {
            this.setupGalleryUpload(container);
        } else if (appName === 'contact') {
            this.setupContactForm(container);
        } else if (appName === 'settings') {
            this.setupSettingsTabs(container);
        }
    }

    setupProjectFilters(container) {
        const filters = container.querySelectorAll('.project-filter');
        filters.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filters.forEach(f => {
                    f.classList.remove('bg-blue-500', 'active');
                    f.classList.add('bg-gray-700');
                });
                btn.classList.remove('bg-gray-700');
                btn.classList.add('bg-blue-500', 'active');

                // Filter projects
                const filter = btn.dataset.filter;
                const cards = container.querySelectorAll('.project-card');
                cards.forEach(card => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    setupGalleryUpload(container) {
        const uploadInput = container.querySelector('#galleryUpload');
        if (uploadInput) {
            uploadInput.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                files.forEach(file => this.uploadGalleryImage(file));
                e.target.value = '';
            });
        }
    }

    uploadGalleryImage(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            this.galleryImages.push({
                url: e.target.result,
                name: file.name,
                type: file.type,
                size: file.size,
                uploadDate: new Date().toISOString()
            });
            this.saveGalleryImages();
            
            // Refresh gallery window
            this.refreshAppWindow('gallery');
            window.showToast('✓ Image uploaded successfully', 'success');
        };
        reader.readAsDataURL(file);
    }

    setupContactForm(container) {
        const form = container.querySelector('#contactForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                const data = Object.fromEntries(formData);
                
                console.log('Contact form submitted:', data);
                window.showToast('✓ Message sent successfully!', 'success');
                form.reset();
            });
        }
    }

    setupSettingsTabs(container) {
        const tabs = container.querySelectorAll('.settings-tab');
        const content = container.querySelector('#settingsContent');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => {
                    t.classList.remove('bg-white/10', 'active');
                    t.classList.add('hover:bg-white/5');
                });
                tab.classList.add('bg-white/10', 'active');
                tab.classList.remove('hover:bg-white/5');

                const tabName = tab.dataset.tab;
                content.innerHTML = this.getSettingsTabContent(tabName);
            });
        });
    }

    // File Explorer Functions
    getFolderBreadcrumb() {
        if (!this.currentFolder) return 'This PC > Portfolio';
        let breadcrumb = 'This PC > Portfolio';
        this.folderHistory.forEach(folder => {
            breadcrumb += ` > ${folder.name}`;
        });
        breadcrumb += ` > ${this.currentFolder.name}`;
        return breadcrumb;
    }

    openExplorerItem(index) {
        const currentFiles = this.currentFolder ? this.currentFolder.items : this.explorerFiles;
        const item = currentFiles[index];
        
        if (!item) return;

        if (item.type === 'folder') {
            // Enter folder
            if (this.currentFolder) {
                this.folderHistory.push(this.currentFolder);
            }
            this.currentFolder = item;
            this.refreshAppWindow('explorer');
        } else if (item.type === 'pdf') {
            this.openPDFViewer(item);
        } else if (item.type === 'txt' || item.type === 'html' || item.type === 'js') {
            this.openTextEditor(item);
        } else {
            window.showToast('Opening ' + item.name, 'info');
        }
    }

    goBackFolder() {
        if (this.folderHistory.length > 0) {
            this.currentFolder = this.folderHistory.pop();
            this.refreshAppWindow('explorer');
        }
    }

    goUpFolder() {
        if (this.folderHistory.length > 0) {
            this.currentFolder = this.folderHistory.pop();
        } else {
            this.currentFolder = null;
        }
        this.refreshAppWindow('explorer');
    }

    showCreateFileDialog() {
        window.authSystem.requireAuth(() => {
            const html = `
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-4">Create New</h3>
                    <form id="createFileForm" class="space-y-4">
                        <div>
                            <label class="block text-sm mb-2">Type</label>
                            <select name="type" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                                <option value="folder">Folder</option>
                                <option value="txt">Text File (.txt)</option>
                                <option value="html">HTML File (.html)</option>
                                <option value="js">JavaScript File (.js)</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Name</label>
                            <input type="text" name="name" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" placeholder="Enter name" required>
                        </div>
                        <div class="flex gap-2">
                            <button type="submit" class="flex-1 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition">Create</button>
                            <button type="button" onclick="this.closest('.window').querySelector('.close').click()" class="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition">Cancel</button>
                        </div>
                    </form>
                </div>
            `;

            const win = window.windowManager.createWindow('create-file', {
                title: 'New',
                icon: 'fa-plus',
                width: 400,
                height: 320
            });

            const body = win.element.querySelector('.window-body');
            body.innerHTML = html;

            const form = body.querySelector('#createFileForm');
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                const type = formData.get('type');
                const name = formData.get('name');

                this.createNewFile(type, name);
                window.windowManager.closeWindow(win.element);
            });
        });
    }

    createNewFile(type, name) {
        const icons = {
            folder: { icon: 'fa-folder', color: 'yellow' },
            txt: { icon: 'fa-file-alt', color: 'gray' },
            html: { icon: 'fa-file-code', color: 'blue' },
            js: { icon: 'fa-file-code', color: 'yellow' }
        };

        const newFile = {
            name: type === 'folder' ? name : `${name}.${type}`,
            type: type,
            icon: icons[type].icon,
            color: icons[type].color,
            content: type !== 'folder' ? '' : undefined,
            items: type === 'folder' ? [] : undefined
        };

        const currentFiles = this.currentFolder ? this.currentFolder.items : this.explorerFiles;
        currentFiles.push(newFile);
        
        this.saveExplorerFiles();
        this.refreshAppWindow('explorer');
        window.showToast('✓ Created successfully', 'success');
    }

    openTextEditor(file) {
        const html = `
            <div class="h-full flex flex-col">
                <div class="p-3 border-b border-gray-700 bg-white/5 flex items-center justify-between">
                    <span class="text-sm font-medium">${file.name}</span>
                    <div class="flex gap-2">
                        <button class="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded transition text-sm" onclick="appsManager.saveTextFile('${file.name}')">
                            <i class="fas fa-save mr-2"></i>Save
                        </button>
                    </div>
                </div>
                <div class="flex-1 p-4">
                    <textarea id="textEditor-${file.name}" class="w-full h-full bg-white/5 border border-gray-600 rounded-lg p-4 outline-none focus:border-blue-500 transition font-mono text-sm resize-none" placeholder="Start typing...">${file.content || ''}</textarea>
                </div>
            </div>
        `;

        const win = window.windowManager.createWindow('editor-' + file.name, {
            title: file.name,
            icon: file.icon,
            width: 800,
            height: 600
        });

        win.element.querySelector('.window-body').innerHTML = html;
    }

    saveTextFile(fileName) {
        const textarea = document.getElementById(`textEditor-${fileName}`);
        if (!textarea) return;

        const content = textarea.value;
        
        // Find and update the file
        const findAndUpdate = (files) => {
            for (let file of files) {
                if (file.name === fileName) {
                    file.content = content;
                    return true;
                }
                if (file.type === 'folder' && file.items) {
                    if (findAndUpdate(file.items)) return true;
                }
            }
            return false;
        };

        findAndUpdate(this.explorerFiles);
        this.saveExplorerFiles();
        window.showToast('✓ File saved', 'success');
    }

        // Continuing from previous part...

    openPDFViewer(file) {
        const html = `
            <div class="h-full flex flex-col">
                <div class="p-4 bg-gray-900 flex items-center justify-between border-b border-gray-700">
                    <div class="flex items-center gap-4">
                        <button class="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded transition">
                            <i class="fas fa-search-minus"></i>
                        </button>
                        <span class="text-sm">100%</span>
                        <button class="px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded transition">
                            <i class="fas fa-search-plus"></i>
                        </button>
                    </div>
                    <button class="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded transition" onclick="appsManager.downloadPDF('${file.name}')">
                        <i class="fas fa-download mr-2"></i>Download
                    </button>
                </div>
                <div class="flex-1 overflow-auto bg-gray-800 p-8">
                    <div class="max-w-4xl mx-auto bg-white p-12 shadow-2xl min-h-full">
                        <div class="text-gray-800">
                            <h1 class="text-4xl font-bold mb-6">${this.portfolioData.name}</h1>
                            <h2 class="text-2xl text-gray-600 mb-8">${this.portfolioData.title}</h2>
                            
                            <div class="mb-8">
                                <h3 class="text-xl font-bold mb-3 text-gray-900">Contact Information</h3>
                                <p>Email: ${this.portfolioData.email}</p>
                                <p>Phone: ${this.portfolioData.phone}</p>
                                <p>Location: ${this.portfolioData.location}</p>
                            </div>
                            
                            <div class="mb-8">
                                <h3 class="text-xl font-bold mb-3 text-gray-900">Professional Summary</h3>
                                <p class="text-gray-700">${this.portfolioData.bio}</p>
                            </div>
                            
                            <div class="mb-8">
                                <h3 class="text-xl font-bold mb-3 text-gray-900">Skills</h3>
                                <div class="flex flex-wrap gap-2">
                                    ${this.portfolioData.skills.map(s => `<span class="px-3 py-1 bg-gray-200 text-gray-800 rounded">${s.name}</span>`).join('')}
                                </div>
                            </div>
                            
                            <div class="mb-8">
                                <h3 class="text-xl font-bold mb-3 text-gray-900">Experience</h3>
                                ${this.portfolioData.experience.map(exp => `
                                    <div class="mb-4">
                                        <h4 class="font-bold text-lg">${exp.title}</h4>
                                        <p class="text-gray-600">${exp.company} | ${exp.period}</p>
                                        <p class="text-gray-700 mt-2">${exp.description}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const win = window.windowManager.createWindow('pdf-' + file.name, {
            title: file.name,
            icon: 'fa-file-pdf',
            width: 900,
            height: 700
        });

        win.element.querySelector('.window-body').innerHTML = html;
    }

    downloadPDF(filename) {
        window.showToast('✓ Downloading ' + filename, 'info');
    }

    showExplorerContextMenu(event, index) {
        event.preventDefault();
        event.stopPropagation();
        
        const isAdmin = window.authSystem?.isLoggedIn;
        const currentFiles = this.currentFolder ? this.currentFolder.items : this.explorerFiles;
        const file = currentFiles[index];

        const menuItems = [
            { icon: 'fa-folder-open', text: 'Open', action: () => this.openExplorerItem(index) }
        ];

        if (isAdmin) {
            menuItems.push(
                { divider: true },
                { icon: 'fa-edit', text: 'Rename', action: () => this.renameFile(index) },
                { icon: 'fa-trash', text: 'Delete', action: () => this.deleteFile(index) }
            );
        }

        window.showContextMenu(event.clientX, event.clientY, menuItems);
    }

    renameFile(index) {
        window.authSystem.requireAuth(() => {
            const currentFiles = this.currentFolder ? this.currentFolder.items : this.explorerFiles;
            const file = currentFiles[index];
            const newName = prompt('Enter new name:', file.name);
            if (newName && newName !== file.name) {
                file.name = newName;
                this.saveExplorerFiles();
                this.refreshAppWindow('explorer');
                window.showToast('✓ Renamed successfully', 'success');
            }
        });
    }

    deleteFile(index) {
        window.authSystem.requireAuth(() => {
            const currentFiles = this.currentFolder ? this.currentFolder.items : this.explorerFiles;
            const file = currentFiles[index];
            
            if (confirm(`Delete ${file.name}?`)) {
                // Move to recycle bin
                this.recycleBin.push({
                    ...file,
                    deletedAt: new Date().toISOString(),
                    originalLocation: this.getFolderBreadcrumb()
                });
                
                currentFiles.splice(index, 1);
                this.saveExplorerFiles();
                this.saveRecycleBin();
                this.refreshAppWindow('explorer');
                this.refreshAppWindow('recycle');
                window.showToast('✓ Moved to Recycle Bin', 'success');
            }
        });
    }

    // Recycle Bin Functions
    showRecycleContextMenu(event, index) {
        event.preventDefault();
        event.stopPropagation();
        
        const isAdmin = window.authSystem?.isLoggedIn;
        if (!isAdmin) return;

        const menuItems = [
            { icon: 'fa-undo', text: 'Restore', action: () => this.restoreFromRecycle(index) },
            { divider: true },
            { icon: 'fa-trash', text: 'Delete Permanently', action: () => this.deletePermanently(index) }
        ];

        window.showContextMenu(event.clientX, event.clientY, menuItems);
    }

    restoreFromRecycle(index) {
        const item = this.recycleBin[index];
        delete item.deletedAt;
        delete item.originalLocation;
        
        this.explorerFiles.push(item);
        this.recycleBin.splice(index, 1);
        
        this.saveExplorerFiles();
        this.saveRecycleBin();
        this.refreshAppWindow('recycle');
        this.refreshAppWindow('explorer');
        window.showToast('✓ Item restored', 'success');
    }

    restoreAllFromRecycle() {
        if (this.recycleBin.length === 0) return;
        
        if (confirm(`Restore all ${this.recycleBin.length} items?`)) {
            this.recycleBin.forEach(item => {
                delete item.deletedAt;
                delete item.originalLocation;
                this.explorerFiles.push(item);
            });
            
            this.recycleBin = [];
            this.saveExplorerFiles();
            this.saveRecycleBin();
            this.refreshAppWindow('recycle');
            this.refreshAppWindow('explorer');
            window.showToast('✓ All items restored', 'success');
        }
    }

    deletePermanently(index) {
        if (confirm('Delete permanently? This cannot be undone.')) {
            this.recycleBin.splice(index, 1);
            this.saveRecycleBin();
            this.refreshAppWindow('recycle');
            window.showToast('✓ Deleted permanently', 'success');
        }
    }

    emptyRecycleBin() {
        if (confirm(`Permanently delete all ${this.recycleBin.length} items? This cannot be undone.`)) {
            this.recycleBin = [];
            this.saveRecycleBin();
            this.refreshAppWindow('recycle');
            window.showToast('✓ Recycle Bin emptied', 'success');
        }
    }

    // Gallery Functions
    openImageViewer(index) {
        const image = this.galleryImages[index];
        if (!image) return;

        const isVideo = image.type?.startsWith('video');
        const html = `
            <div class="h-full flex flex-col bg-black">
                <div class="p-4 bg-gray-900 flex items-center justify-between border-b border-gray-700">
                    <span class="text-sm">${image.name}</span>
                    <div class="flex gap-2">
                        <button class="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded transition text-sm" onclick="appsManager.setAsWallpaper(${index})">
                            <i class="fas fa-image mr-2"></i>Set as Wallpaper
                        </button>
                        <button class="px-3 py-1 bg-green-500 hover:bg-green-600 rounded transition text-sm" onclick="appsManager.downloadImage(${index})">
                            <i class="fas fa-download mr-2"></i>Download
                        </button>
                    </div>
                </div>
                <div class="flex-1 flex items-center justify-center p-4">
                    ${isVideo ? `
                        <video src="${image.url}" controls class="max-w-full max-h-full"></video>
                    ` : `
                        <img src="${image.url}" alt="${image.name}" class="max-w-full max-h-full object-contain">
                    `}
                </div>
                <div class="p-4 bg-gray-900 flex items-center justify-center gap-4 border-t border-gray-700">
                    <button class="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded transition" onclick="appsManager.openImageViewer(${Math.max(0, index - 1)})" ${index === 0 ? 'disabled' : ''}>
                        <i class="fas fa-chevron-left mr-2"></i>Previous
                    </button>
                    <span class="text-sm">${index + 1} / ${this.galleryImages.length}</span>
                    <button class="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded transition" onclick="appsManager.openImageViewer(${Math.min(this.galleryImages.length - 1, index + 1)})" ${index === this.galleryImages.length - 1 ? 'disabled' : ''}>
                        Next<i class="fas fa-chevron-right ml-2"></i>
                    </button>
                </div>
            </div>
        `;

        // Close existing image viewer if open
        const existing = window.windowManager.windows.find(w => w.appName.startsWith('image-viewer'));
        if (existing) {
            window.windowManager.closeWindow(existing.element);
        }

        const win = window.windowManager.createWindow('image-viewer-' + index, {
            title: 'Photos',
            icon: 'fa-image',
            width: 900,
            height: 700
        });

        win.element.querySelector('.window-body').innerHTML = html;
    }

    setAsWallpaper(index) {
        const image = this.galleryImages[index];
        if (image && !image.type?.startsWith('video')) {
            document.getElementById('desktop').style.backgroundImage = `url('${image.url}')`;
            localStorage.setItem('win11_wallpaper', image.url);
            window.showToast('✓ Wallpaper changed', 'success');
        } else {
            window.showToast('✗ Cannot set video as wallpaper', 'error');
        }
    }

    downloadImage(index) {
        const image = this.galleryImages[index];
        if (!image) return;

        const a = document.createElement('a');
        a.href = image.url;
        a.download = image.name;
        a.click();
        window.showToast('✓ Downloading ' + image.name, 'success');
    }

    deleteGalleryImage(index) {
        window.authSystem.requireAuth(() => {
            if (confirm('Are you sure you want to delete this image?')) {
                this.galleryImages.splice(index, 1);
                this.saveGalleryImages();
                this.refreshAppWindow('gallery');
                window.showToast('✓ Image deleted', 'success');
            }
        });
    }

    // Edit Functions
    editAbout() {
        window.authSystem.requireAuth(() => {
            const data = this.portfolioData;
            const html = `
                <div class="p-6 overflow-auto h-full">
                    <h3 class="text-xl font-bold mb-4">Edit Profile</h3>
                    <form id="editAboutForm" class="space-y-4">
                        <div>
                            <label class="block text-sm mb-2">Name</label>
                            <input type="text" name="name" value="${data.name}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Title</label>
                            <input type="text" name="title" value="${data.title}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Bio</label>
                            <textarea name="bio" rows="4" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>${data.bio}</textarea>
                        </div>
                        <div class="flex gap-2">
                            <button type="submit" class="flex-1 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition">
                                <i class="fas fa-save mr-2"></i>Save
                            </button>
                            <button type="button" onclick="this.closest('.window').querySelector('.close').click()" class="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition">Cancel</button>
                        </div>
                    </form>
                </div>
            `;

            const win = window.windowManager.createWindow('edit-about', {
                title: 'Edit Profile',
                icon: 'fa-edit',
                width: 500,
                height: 500
            });

            const body = win.element.querySelector('.window-body');
            body.innerHTML = html;

            const form = body.querySelector('#editAboutForm');
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                this.portfolioData.name = formData.get('name');
                this.portfolioData.title = formData.get('title');
                this.portfolioData.bio = formData.get('bio');
                this.savePortfolioData();
                this.refreshAppWindow('about');
                window.windowManager.closeWindow(win.element);
                window.showToast('✓ Profile updated successfully', 'success');
            });
        });
    }

    editContact() {
        window.authSystem.requireAuth(() => {
            const data = this.portfolioData;
            const html = `
                <div class="p-6 overflow-auto h-full">
                    <h3 class="text-xl font-bold mb-4">Edit Contact Information</h3>
                    <form id="editContactForm" class="space-y-4">
                        <div>
                            <label class="block text-sm mb-2">Email</label>
                            <input type="email" name="email" value="${data.email}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Phone</label>
                            <input type="tel" name="phone" value="${data.phone}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Location</label>
                            <input type="text" name="location" value="${data.location}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">LinkedIn URL</label>
                            <input type="url" name="linkedin" value="${data.social.linkedin}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition">
                        </div>
                        <div>
                            <label class="block text-sm mb-2">GitHub URL</label>
                            <input type="url" name="github" value="${data.social.github}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition">
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Twitter URL</label>
                            <input type="url" name="twitter" value="${data.social.twitter}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition">
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Instagram URL</label>
                            <input type="url" name="instagram" value="${data.social.instagram}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition">
                        </div>
                        <div class="flex gap-2">
                            <button type="submit" class="flex-1 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition">
                                <i class="fas fa-save mr-2"></i>Save
                            </button>
                            <button type="button" onclick="this.closest('.window').querySelector('.close').click()" class="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition">Cancel</button>
                        </div>
                    </form>
                </div>
            `;

            const win = window.windowManager.createWindow('edit-contact', {
                title: 'Edit Contact',
                icon: 'fa-edit',
                width: 500,
                height: 700
            });

            const body = win.element.querySelector('.window-body');
            body.innerHTML = html;

            const form = body.querySelector('#editContactForm');
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                this.portfolioData.email = formData.get('email');
                this.portfolioData.phone = formData.get('phone');
                this.portfolioData.location = formData.get('location');
                this.portfolioData.social.linkedin = formData.get('linkedin');
                this.portfolioData.social.github = formData.get('github');
                this.portfolioData.social.twitter = formData.get('twitter');
                this.portfolioData.social.instagram = formData.get('instagram');
                this.savePortfolioData();
                this.refreshAppWindow('contact');
                window.windowManager.closeWindow(win.element);
                window.showToast('✓ Contact info updated successfully', 'success');
            });
        });
    }

    addNewProject() {
        window.authSystem.requireAuth(() => {
            const html = `
                <div class="p-6 overflow-auto h-full">
                    <h3 class="text-xl font-bold mb-4">Add New Project</h3>
                    <form id="addProjectForm" class="space-y-4">
                        <div>
                            <label class="block text-sm mb-2">Project Title</label>
                            <input type="text" name="title" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Category</label>
                            <select name="category" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                                <option value="web">Web Development</option>
                                <option value="seo">SEO</option>
                                <option value="design">Design</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Description</label>
                            <textarea name="description" rows="3" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required></textarea>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Technologies (comma separated)</label>
                            <input type="text" name="tech" placeholder="React, Node.js, MongoDB" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Project URL</label>
                            <input type="url" name="url" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition">
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Project Image</label>
                            <input type="file" name="image" accept="image/*" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition">
                        </div>
                        <div class="flex gap-2">
                            <button type="submit" class="flex-1 px-6 py-2 bg-green-500 hover:bg-green-600 rounded-lg transition">
                                <i class="fas fa-plus mr-2"></i>Add Project
                            </button>
                            <button type="button" onclick="this.closest('.window').querySelector('.close').click()" class="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition">Cancel</button>
                        </div>
                    </form>
                </div>
            `;

            const win = window.windowManager.createWindow('add-project', {
                title: 'Add Project',
                icon: 'fa-plus',
                width: 600,
                height: 700
            });

            const body = win.element.querySelector('.window-body');
            body.innerHTML = html;

            const form = body.querySelector('#addProjectForm');
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                const imageFile = formData.get('image');

                const addProject = (imageUrl) => {
                    const newProject = {
                        id: Date.now(),
                        title: formData.get('title'),
                        category: formData.get('category'),
                        description: formData.get('description'),
                        tech: formData.get('tech').split(',').map(t => t.trim()),
                        url: formData.get('url'),
                        image: imageUrl
                    };

                    this.portfolioData.projects.push(newProject);
                    this.savePortfolioData();
                    this.refreshAppWindow('projects');
                    window.windowManager.closeWindow(win.element);
                    window.showToast('✓ Project added successfully', 'success');
                };

                if (imageFile && imageFile.size > 0) {
                    const reader = new FileReader();
                    reader.onload = (e) => addProject(e.target.result);
                    reader.readAsDataURL(imageFile);
                } else {
                    addProject('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop');
                }
            });
        });
    }

    editProject(id) {
        window.authSystem.requireAuth(() => {
            const project = this.portfolioData.projects.find(p => p.id === id);
            if (!project) return;

            const html = `
                <div class="p-6 overflow-auto h-full">
                    <h3 class="text-xl font-bold mb-4">Edit Project</h3>
                    <form id="editProjectForm" class="space-y-4">
                        <div>
                            <label class="block text-sm mb-2">Project Title</label>
                            <input type="text" name="title" value="${project.title}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Category</label>
                            <select name="category" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                                <option value="web" ${project.category === 'web' ? 'selected' : ''}>Web Development</option>
                                <option value="seo" ${project.category === 'seo' ? 'selected' : ''}>SEO</option>
                                <option value="design" ${project.category === 'design' ? 'selected' : ''}>Design</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Description</label>
                            <textarea name="description" rows="3" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>${project.description}</textarea>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Technologies (comma separated)</label>
                            <input type="text" name="tech" value="${project.tech.join(', ')}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition" required>
                        </div>
                        <div>
                            <label class="block text-sm mb-2">Project URL</label>
                            <input type="url" name="url" value="${project.url}" class="w-full px-4 py-2 bg-white/10 border border-gray-600 rounded-lg outline-none focus:border-blue-500 transition">
                        </div>
                        <div class="flex gap-2">
                            <button type="submit" class="flex-1 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg transition">
                                <i class="fas fa-save mr-2"></i>Save
                            </button>
                            <button type="button" onclick="this.closest('.window').querySelector('.close').click()" class="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition">Cancel</button>
                        </div>
                    </form>
                </div>
            `;

            const win = window.windowManager.createWindow('edit-project-' + id, {
                title: 'Edit Project',
                icon: 'fa-edit',
                width: 600,
                height: 650
            });

            const body = win.element.querySelector('.window-body');
            body.innerHTML = html;

            const form = body.querySelector('#editProjectForm');
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const formData = new FormData(form);
                
                project.title = formData.get('title');
                project.category = formData.get('category');
                project.description = formData.get('description');
                project.tech = formData.get('tech').split(',').map(t => t.trim());
                project.url = formData.get('url');

                this.savePortfolioData();
                this.refreshAppWindow('projects');
                window.windowManager.closeWindow(win.element);
                window.showToast('✓ Project updated successfully', 'success');
            });
        });
    }

    deleteProject(id) {
        window.authSystem.requireAuth(() => {
            if (confirm('Are you sure you want to delete this project?')) {
                this.portfolioData.projects = this.portfolioData.projects.filter(p => p.id !== id);
                this.savePortfolioData();
                this.refreshAppWindow('projects');
                window.showToast('✓ Project deleted successfully', 'success');
            }
        });
    }

    viewProject(id) {
        const project = this.portfolioData.projects.find(p => p.id === id);
        if (!project) return;

        const html = `
            <div class="p-8 overflow-auto h-full">
                <div class="max-w-3xl mx-auto">
                    <img src="${project.image}" alt="${project.title}" class="w-full h-64 object-cover rounded-lg mb-6">
                    <h2 class="text-3xl font-bold mb-4">${project.title}</h2>
                    <div class="flex gap-2 mb-6 flex-wrap">
                        ${project.tech.map(t => `<span class="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">${t}</span>`).join('')}
                    </div>
                    <p class="text-gray-300 leading-relaxed mb-6">${project.description}</p>
                    ${project.url ? `
                        <a href="${project.url}" target="_blank" class="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg transition">
                            <i class="fas fa-external-link-alt"></i>
                            Visit Project
                        </a>
                    ` : ''}
                </div>
            </div>
        `;

        const win = window.windowManager.createWindow('view-project-' + id, {
            title: project.title,
            icon: 'fa-eye',
            width: 800,
            height: 600
        });

        win.element.querySelector('.window-body').innerHTML = html;
    }

    changeWallpaper() {
        const wallpapers = [
            'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=1920&h=1080&fit=crop',
            'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1920&h=1080&fit=crop',
            'https://images.unsplash.com/photo-1557683316-973673baf926?w=1920&h=1080&fit=crop',
            'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1920&h=1080&fit=crop',
            'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=1920&h=1080&fit=crop'
        ];

        const html = `
            <div class="p-6">
                <h3 class="text-xl font-bold mb-4">Choose Wallpaper</h3>
                <div class="grid grid-cols-3 gap-4 mb-4">
                    ${wallpapers.map((url, i) => `
                        <div class="cursor-pointer border-2 border-transparent hover:border-blue-500 rounded-lg overflow-hidden transition" onclick="appsManager.setWallpaperFromURL('${url}')">
                            <img src="${url}" alt="Wallpaper ${i + 1}" class="w-full h-32 object-cover">
                        </div>
                    `).join('')}
                </div>
                <div class="flex gap-2">
                    <label class="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-center cursor-pointer transition">
                        <i class="fas fa-upload mr-2"></i>Upload Custom
                        <input type="file" accept="image/*" onchange="appsManager.uploadWallpaper(event)" class="hidden">
                    </label>
                    <button onclick="this.closest('.window').querySelector('.close').click()" class="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition">Close</button>
                </div>
            </div>
        `;

        const win = window.windowManager.createWindow('wallpaper-picker', {
            title: 'Wallpaper',
            icon: 'fa-image',
            width: 600,
            height: 500
        });

        win.element.querySelector('.window-body').innerHTML = html;
    }

    setWallpaperFromURL(url) {
        document.getElementById('desktop').style.backgroundImage = `url('${url}')`;
        localStorage.setItem('win11_wallpaper', url);
        window.showToast('✓ Wallpaper changed', 'success');
    }

    uploadWallpaper(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.setWallpaperFromURL(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    }

    clearAllData() {
        if (confirm('This will clear all your data including gallery, projects, and settings. Are you sure?')) {
            localStorage.clear();
            window.showToast('✓ All data cleared. Refreshing...', 'info');
            setTimeout(() => location.reload(), 1500);
        }
    }

    downloadResume() {
        window.showToast('✓ Generating PDF...', 'info');
        setTimeout(() => {
            window.showToast('✓ Resume downloaded', 'success');
        }, 1000);
    }

    refreshAppWindow(appName) {
        const windowObj = window.windowManager.windows.find(w => w.appName === appName);
        if (windowObj) {
            const content = this.getAppContent(appName);
            const bodyEl = windowObj.element.querySelector('.window-body');
            bodyEl.innerHTML = content;
            this.setupAppEventListeners(appName, bodyEl);
        }
    }
}

// Initialize apps manager
window.appsManager = new AppsManager();