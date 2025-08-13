class RecipeManager {
    constructor() {
        this.recipes = [];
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
        this.changeColumns(savedColumns);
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
        // 预览页面不需要绑定任何控制事件
    }

    changeColumns(columns) {
        const grid = document.getElementById('recipes-grid');
        grid.className = 'recipes-grid';
        grid.classList.add(`columns-${columns}`);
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
        `;

        return card;
    }

    saveToStorage() {
        localStorage.setItem('recipes', JSON.stringify(this.recipes));
    }
}

let recipeManager;

document.addEventListener('DOMContentLoaded', () => {
    recipeManager = new RecipeManager();
});