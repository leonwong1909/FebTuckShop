class RecipeManager {
    constructor() {
        this.recipes = [];
        this.currentEditId = null;
        this.isEditMode = false;
        this.init();
    }

    async init() {
        await this.loadData();
        this.loadLayout();
        this.renderRecipes();
        this.bindEvents();
    }

    async loadData() {
        try {
            // 尝试从data.json加载数据
            const response = await fetch('data.json');
            if (response.ok) {
                const data = await response.json();
                this.recipes = data.recipes || [];
                console.log('Data loaded from data.json');
                return;
            }
        } catch (error) {
            console.log('Failed to load data.json, using localStorage');
        }
        
        // 如果加载失败，从localStorage加载或使用默认数据
        const stored = localStorage.getItem('recipes');
        if (stored) {
            this.recipes = JSON.parse(stored);
        } else {
            this.loadSampleData();
        }
    }

    loadLayout() {
        const savedColumns = localStorage.getItem('layout_columns') || '3';
        const columnsSelect = document.getElementById('columns');
        if (columnsSelect) {
            columnsSelect.value = savedColumns;
            this.changeColumns(savedColumns);
        }
    }

    loadSampleData() {
        if (this.recipes.length === 0) {
            this.recipes = [
                {
                    id: 1,
                    name: '宫保鸡丁',
                    price: 28.00,
                    stock: 15,
                    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop'
                },
                {
                    id: 2,
                    name: '麻婆豆腐',
                    price: 18.00,
                    stock: 8,
                    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=300&h=200&fit=crop'
                },
                {
                    id: 3,
                    name: '红烧肉',
                    price: 35.00,
                    stock: 0,
                    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=200&fit=crop'
                },
                {
                    id: 4,
                    name: '清蒸鲈鱼',
                    price: 48.00,
                    stock: 6,
                    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop'
                },
                {
                    id: 5,
                    name: '酸辣土豆丝',
                    price: 12.00,
                    stock: 20,
                    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=200&fit=crop'
                },
                {
                    id: 6,
                    name: '糖醋里脊',
                    price: 32.00,
                    stock: 10,
                    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=300&h=200&fit=crop'
                }
            ];
            this.saveToStorage();
            this.renderRecipes();
        }
    }

    bindEvents() {
        document.getElementById('columns').addEventListener('change', (e) => {
            this.changeColumns(e.target.value);
        });

        document.getElementById('save-layout').addEventListener('click', () => {
            this.saveLayout();
        });

        document.getElementById('add-recipe').addEventListener('click', () => {
            this.openModal();
        });

        document.getElementById('edit-mode').addEventListener('click', () => {
            this.toggleEditMode();
        });

        document.getElementById('recipe-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveRecipe();
        });

        document.getElementById('cancel-edit').addEventListener('click', () => {
            this.closeModal();
        });

        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        window.addEventListener('click', (e) => {
            if (e.target === document.getElementById('recipe-modal')) {
                this.closeModal();
            }
        });
    }

    changeColumns(columns) {
        const grid = document.getElementById('recipes-grid');
        grid.className = 'recipes-grid';
        grid.classList.add(`columns-${columns}`);
    }

    saveLayout() {
        const columns = document.getElementById('columns').value;
        localStorage.setItem('layout_columns', columns);
        alert('布局设置已保存！');
    }

    toggleEditMode() {
        this.isEditMode = !this.isEditMode;
        const grid = document.getElementById('recipes-grid');
        const editBtn = document.getElementById('edit-mode');
        
        if (this.isEditMode) {
            grid.classList.add('edit-mode');
            editBtn.textContent = '退出编辑';
            editBtn.style.backgroundColor = '#e74c3c';
        } else {
            grid.classList.remove('edit-mode');
            editBtn.textContent = '编辑模式';
            editBtn.style.backgroundColor = '#3498db';
        }
    }

    openModal(recipe = null) {
        const modal = document.getElementById('recipe-modal');
        const title = document.getElementById('modal-title');
        const form = document.getElementById('recipe-form');
        
        if (recipe) {
            title.textContent = '编辑商品';
            document.getElementById('recipe-name').value = recipe.name;
            document.getElementById('recipe-price').value = recipe.price;
            document.getElementById('recipe-stock').value = recipe.stock;
            document.getElementById('recipe-image').value = recipe.image || '';
            this.currentEditId = recipe.id;
        } else {
            title.textContent = '添加商品';
            form.reset();
            this.currentEditId = null;
        }
        
        modal.style.display = 'block';
    }

    closeModal() {
        document.getElementById('recipe-modal').style.display = 'none';
        document.getElementById('recipe-form').reset();
        this.currentEditId = null;
    }

    saveRecipe() {
        const name = document.getElementById('recipe-name').value.trim();
        const price = parseFloat(document.getElementById('recipe-price').value);
        const stock = parseInt(document.getElementById('recipe-stock').value);
        const image = document.getElementById('recipe-image').value.trim();

        if (!name || isNaN(price) || isNaN(stock)) {
            alert('请填写完整的商品信息');
            return;
        }

        const recipe = {
            name,
            price,
            stock,
            image
        };

        if (this.currentEditId) {
            const index = this.recipes.findIndex(r => r.id === this.currentEditId);
            if (index !== -1) {
                recipe.id = this.currentEditId;
                this.recipes[index] = recipe;
            }
        } else {
            recipe.id = Date.now();
            this.recipes.push(recipe);
        }

        this.saveToStorage();
        this.renderRecipes();
        this.closeModal();
    }

    deleteRecipe(id) {
        if (confirm('确定要删除这个商品吗？')) {
            this.recipes = this.recipes.filter(recipe => recipe.id !== id);
            this.saveToStorage();
            this.renderRecipes();
        }
    }

    renderRecipes() {
        const grid = document.getElementById('recipes-grid');
        grid.innerHTML = '';

        this.recipes.forEach(recipe => {
            const card = this.createRecipeCard(recipe);
            grid.appendChild(card);
        });
    }

    createRecipeCard(recipe) {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        if (recipe.stock === 0) {
            card.classList.add('sold-out');
        }

        const imageStyle = recipe.image ? 
            `background-image: url('${recipe.image}')` : 
            '';

        card.innerHTML = `
            <div class="recipe-image ${recipe.image ? '' : 'default'}" style="${imageStyle}">
                ${!recipe.image ? '🍽️' : ''}
            </div>
            <div class="recipe-info">
                <div class="recipe-name">${recipe.name}</div>
                <div class="recipe-price">¥${recipe.price.toFixed(2)}</div>
                <div class="recipe-stock ${recipe.stock === 0 ? 'out-of-stock' : ''}">
                    ${recipe.stock === 0 ? '' : `库存: ${recipe.stock}`}
                </div>
            </div>
            <div class="recipe-actions">
                <button class="action-btn edit-btn" onclick="recipeManager.openModal(${JSON.stringify(recipe).replace(/"/g, '&quot;')})">✏️</button>
                <button class="action-btn delete-btn" onclick="recipeManager.deleteRecipe(${recipe.id})">🗑️</button>
            </div>
        `;

        return card;
    }

    saveToStorage() {
        localStorage.setItem('recipes', JSON.stringify(this.recipes));
    }
}

let recipeManager;

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing RecipeManager...');
    recipeManager = new RecipeManager();
    console.log('RecipeManager initialized');
});