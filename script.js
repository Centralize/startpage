// Startpage Application
class StartpageApp {
    constructor() {
        this.categories = [];
        this.currentEditingCategory = null;
        this.currentEditingLink = null;
        this.searchEngines = {
            google: 'https://www.google.com/search?q=',
            duckduckgo: 'https://duckduckgo.com/?q=',
            bing: 'https://www.bing.com/search?q='
        };
        this.currentSearchEngine = 'google';
        
        this.init();
    }

    init() {
        this.loadData();
        this.bindEvents();
        this.render();
        this.checkFontAwesome();
    }

    checkFontAwesome() {
        // Check if Font Awesome is loaded
        setTimeout(() => {
            const testIcon = document.createElement('i');
            testIcon.className = 'fas fa-home';
            testIcon.style.position = 'absolute';
            testIcon.style.left = '-9999px';
            document.body.appendChild(testIcon);

            const computedStyle = window.getComputedStyle(testIcon, ':before');
            const content = computedStyle.getPropertyValue('content');

            if (content === 'none' || content === '') {
                console.warn('Font Awesome may not be loaded properly');
            } else {
                console.log('Font Awesome is loaded correctly');
            }

            document.body.removeChild(testIcon);
        }, 1000);
    }

    // Data management
    loadData() {
        const savedData = localStorage.getItem('startpage-data');
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                this.categories = data.categories || [];
                this.currentSearchEngine = data.searchEngine || 'google';
            } catch (e) {
                console.error('Error loading data:', e);
                this.categories = [];
            }
        }
    }

    saveData() {
        const data = {
            categories: this.categories,
            searchEngine: this.currentSearchEngine,
            lastUpdated: new Date().toISOString()
        };
        localStorage.setItem('startpage-data', JSON.stringify(data));
    }

    // Event binding
    bindEvents() {
        // Header buttons
        document.getElementById('addCategoryBtn').addEventListener('click', () => this.showCategoryModal());
        document.getElementById('addFirstCategoryBtn').addEventListener('click', () => this.showCategoryModal());
        document.getElementById('settingsBtn').addEventListener('click', () => this.showSettingsModal());

        // Search functionality
        document.getElementById('searchBtn').addEventListener('click', () => this.performSearch());
        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.performSearch();
        });

        // Search engine selection
        document.querySelectorAll('.search-engine').forEach(btn => {
            btn.addEventListener('click', (e) => this.setSearchEngine(e.target.dataset.engine));
        });

        // Category modal
        document.getElementById('closeCategoryModal').addEventListener('click', () => this.hideCategoryModal());
        document.getElementById('cancelCategoryBtn').addEventListener('click', () => this.hideCategoryModal());
        document.getElementById('categoryForm').addEventListener('submit', (e) => this.saveCategoryForm(e));

        // Link modal
        document.getElementById('closeLinkModal').addEventListener('click', () => this.hideLinkModal());
        document.getElementById('cancelLinkBtn').addEventListener('click', () => this.hideLinkModal());
        document.getElementById('linkForm').addEventListener('submit', (e) => this.saveLinkForm(e));

        // Settings modal
        document.getElementById('closeSettingsModal').addEventListener('click', () => this.hideSettingsModal());
        document.getElementById('exportDataBtn').addEventListener('click', () => this.exportData());
        document.getElementById('importDataBtn').addEventListener('click', () => this.importData());
        document.getElementById('importFileInput').addEventListener('change', (e) => this.handleImportFile(e));
        document.getElementById('clearDataBtn').addEventListener('click', () => this.clearAllData());

        // Close modals on backdrop click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
    }

    // Search functionality
    performSearch() {
        const query = document.getElementById('searchInput').value.trim();
        if (query) {
            const searchUrl = this.searchEngines[this.currentSearchEngine] + encodeURIComponent(query);
            window.open(searchUrl, '_blank');
            document.getElementById('searchInput').value = '';
        }
    }

    setSearchEngine(engine) {
        this.currentSearchEngine = engine;
        document.querySelectorAll('.search-engine').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.engine === engine);
        });
        this.saveData();
    }

    // Category management
    showCategoryModal(category = null) {
        this.currentEditingCategory = category;
        const modal = document.getElementById('categoryModal');
        const title = document.getElementById('categoryModalTitle');
        const form = document.getElementById('categoryForm');
        
        if (category) {
            title.textContent = 'Edit Category';
            document.getElementById('categoryName').value = category.name;
            document.getElementById('categoryIcon').value = category.icon || '';
            document.getElementById('categoryColor').value = category.color || '#3498db';
        } else {
            title.textContent = 'Add Category';
            form.reset();
            document.getElementById('categoryColor').value = '#3498db';
        }
        
        modal.classList.add('active');
        document.getElementById('categoryName').focus();
    }

    hideCategoryModal() {
        document.getElementById('categoryModal').classList.remove('active');
        this.currentEditingCategory = null;
    }

    saveCategoryForm(e) {
        e.preventDefault();
        const name = document.getElementById('categoryName').value.trim();
        const icon = document.getElementById('categoryIcon').value.trim();
        const color = document.getElementById('categoryColor').value;

        if (!name) return;

        // Ensure icon has proper format
        let finalIcon = icon || 'fas fa-bookmark';

        // Handle different icon input formats
        if (finalIcon && finalIcon.trim()) {
            finalIcon = finalIcon.trim();

            // If user just enters icon name like "globe", convert to "fas fa-globe"
            if (!finalIcon.includes(' ') && !finalIcon.startsWith('fa')) {
                finalIcon = 'fas fa-' + finalIcon;
            }
            // If user enters "fa-globe", convert to "fas fa-globe"
            else if (finalIcon.startsWith('fa-')) {
                finalIcon = 'fas ' + finalIcon;
            }
            // If user enters just "fas" or "far", add default icon
            else if (finalIcon === 'fas' || finalIcon === 'far' || finalIcon === 'fab') {
                finalIcon = finalIcon + ' fa-bookmark';
            }
        }

        const categoryData = {
            id: this.currentEditingCategory ? this.currentEditingCategory.id : Date.now().toString(),
            name,
            icon: finalIcon,
            color,
            links: this.currentEditingCategory ? this.currentEditingCategory.links : []
        };

        console.log('Saving category with icon:', finalIcon);

        if (this.currentEditingCategory) {
            const index = this.categories.findIndex(cat => cat.id === this.currentEditingCategory.id);
            this.categories[index] = categoryData;
        } else {
            this.categories.push(categoryData);
        }

        this.saveData();
        this.render();
        this.hideCategoryModal();
    }

    deleteCategory(categoryId) {
        if (confirm('Are you sure you want to delete this category and all its links?')) {
            this.categories = this.categories.filter(cat => cat.id !== categoryId);
            this.saveData();
            this.render();
        }
    }

    // Link management
    showLinkModal(categoryId, link = null) {
        this.currentEditingLink = { categoryId, link };
        const modal = document.getElementById('linkModal');
        const title = document.getElementById('linkModalTitle');
        const form = document.getElementById('linkForm');
        
        if (link) {
            title.textContent = 'Edit Link';
            document.getElementById('linkTitle').value = link.title;
            document.getElementById('linkUrl').value = link.url;
            document.getElementById('linkDescription').value = link.description || '';
        } else {
            title.textContent = 'Add Link';
            form.reset();
        }
        
        modal.classList.add('active');
        document.getElementById('linkTitle').focus();
    }

    hideLinkModal() {
        document.getElementById('linkModal').classList.remove('active');
        this.currentEditingLink = null;
    }

    saveLinkForm(e) {
        e.preventDefault();
        const title = document.getElementById('linkTitle').value.trim();
        const url = document.getElementById('linkUrl').value.trim();
        const description = document.getElementById('linkDescription').value.trim();

        if (!title || !url) return;

        // Ensure URL has protocol
        const finalUrl = url.startsWith('http') ? url : 'https://' + url;

        const linkData = {
            id: this.currentEditingLink.link ? this.currentEditingLink.link.id : Date.now().toString(),
            title,
            url: finalUrl,
            description,
            favicon: this.getFaviconUrl(finalUrl)
        };

        const category = this.categories.find(cat => cat.id === this.currentEditingLink.categoryId);
        if (category) {
            if (this.currentEditingLink.link) {
                const linkIndex = category.links.findIndex(link => link.id === this.currentEditingLink.link.id);
                category.links[linkIndex] = linkData;
            } else {
                category.links.push(linkData);
            }
        }

        this.saveData();
        this.render();
        this.hideLinkModal();
    }

    deleteLink(categoryId, linkId) {
        if (confirm('Are you sure you want to delete this link?')) {
            const category = this.categories.find(cat => cat.id === categoryId);
            if (category) {
                category.links = category.links.filter(link => link.id !== linkId);
                this.saveData();
                this.render();
            }
        }
    }

    getFaviconUrl(url) {
        try {
            const domain = new URL(url).hostname;
            return `https://www.google.com/s2/favicons?domain=${domain}&sz=32`;
        } catch {
            return 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23666"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>';
        }
    }

    // Settings
    showSettingsModal() {
        document.getElementById('settingsModal').classList.add('active');
    }

    hideSettingsModal() {
        document.getElementById('settingsModal').classList.remove('active');
    }

    exportData() {
        const data = {
            categories: this.categories,
            searchEngine: this.currentSearchEngine,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `startpage-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    importData() {
        document.getElementById('importFileInput').click();
    }

    handleImportFile(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.categories && Array.isArray(data.categories)) {
                    if (confirm('This will replace all your current data. Are you sure?')) {
                        this.categories = data.categories;
                        this.currentSearchEngine = data.searchEngine || 'google';
                        this.saveData();
                        this.render();
                        this.hideSettingsModal();
                        alert('Data imported successfully!');
                    }
                } else {
                    alert('Invalid file format. Please select a valid backup file.');
                }
            } catch (error) {
                alert('Error reading file. Please make sure it\'s a valid JSON file.');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    }

    clearAllData() {
        if (confirm('This will delete all your categories and links. This action cannot be undone. Are you sure?')) {
            this.categories = [];
            this.saveData();
            this.render();
            this.hideSettingsModal();
        }
    }

    // Rendering
    render() {
        this.renderCategories();
        this.updateSearchEngineButtons();
    }

    renderCategories() {
        const grid = document.getElementById('categoriesGrid');
        const emptyState = document.getElementById('emptyState');
        
        if (this.categories.length === 0) {
            grid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }
        
        grid.style.display = 'grid';
        emptyState.style.display = 'none';
        
        grid.innerHTML = this.categories.map(category => this.renderCategory(category)).join('');
        
        // Bind category events
        this.bindCategoryEvents();
    }

    renderCategory(category) {
        const linksHtml = category.links.map(link => `
            <a href="${link.url}" class="link-item" target="_blank" rel="noopener noreferrer">
                <img src="${link.favicon}" alt="" class="link-favicon" onerror="this.style.display='none'">
                <div class="link-content">
                    <div class="link-title">${this.escapeHtml(link.title)}</div>
                    ${link.description ? `<div class="link-description">${this.escapeHtml(link.description)}</div>` : ''}
                </div>
                <div class="link-actions">
                    <button class="link-action edit-link" data-category-id="${category.id}" data-link-id="${link.id}" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="link-action delete-link" data-category-id="${category.id}" data-link-id="${link.id}" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </a>
        `).join('');

        return `
            <div class="category" style="--category-color: ${category.color}">
                <div class="category-header" style="background-color: ${category.color}">
                    <div class="category-title">
                        <i class="${category.icon || 'fas fa-bookmark'}"></i>
                        ${this.escapeHtml(category.name)}
                    </div>
                    <div class="category-actions">
                        <button class="category-action add-link" data-category-id="${category.id}" title="Add Link">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="category-action edit-category" data-category-id="${category.id}" title="Edit Category">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="category-action delete-category" data-category-id="${category.id}" title="Delete Category">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="category-links">
                    ${linksHtml}
                    ${category.links.length === 0 ? '<p style="text-align: center; color: #7f8c8d; padding: 1rem;">No links yet. Click + to add your first link.</p>' : ''}
                </div>
            </div>
        `;
    }

    bindCategoryEvents() {
        // Category actions
        document.querySelectorAll('.add-link').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showLinkModal(e.target.closest('[data-category-id]').dataset.categoryId);
            });
        });

        document.querySelectorAll('.edit-category').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const categoryId = e.target.closest('[data-category-id]').dataset.categoryId;
                const category = this.categories.find(cat => cat.id === categoryId);
                this.showCategoryModal(category);
            });
        });

        document.querySelectorAll('.delete-category').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.deleteCategory(e.target.closest('[data-category-id]').dataset.categoryId);
            });
        });

        // Link actions
        document.querySelectorAll('.edit-link').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const categoryId = btn.dataset.categoryId;
                const linkId = btn.dataset.linkId;
                const category = this.categories.find(cat => cat.id === categoryId);
                const link = category.links.find(l => l.id === linkId);
                this.showLinkModal(categoryId, link);
            });
        });

        document.querySelectorAll('.delete-link').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.deleteLink(btn.dataset.categoryId, btn.dataset.linkId);
            });
        });
    }

    updateSearchEngineButtons() {
        document.querySelectorAll('.search-engine').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.engine === this.currentSearchEngine);
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new StartpageApp();
});
