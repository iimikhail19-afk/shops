// ============ ИНИЦИАЛИЗАЦИЯ ============
const tg = window.Telegram?.WebApp || window.parent?.Telegram?.WebApp;
if (tg) {
    tg.expand?.();
    tg.setHeaderColor?.('#667eea');
}

// ============ ДАННЫЕ ============
let products = JSON.parse(localStorage.getItem('products')) || [];
let categories = JSON.parse(localStorage.getItem('categories')) || [];
let isFirstLoad = !localStorage.getItem('products');

// ============ ДЕМО ТОВАРЫ ============
const DEMO_PRODUCTS = [
    { id: 1, name: 'Классическая синяя футболка', description: 'Высокачественная хлопковая футболка. Удобная и стильная. Размеры: XS-XXL.', price: 599, category: 'Футболки', quantity: 25, rating: 4.8, reviews: 156, emoji: '👕' },
    { id: 2, name: 'Черные джинсы Premium', description: 'Идеальные джинсы для повседневносте ношения. Прямой крой, качественная ткань.', price: 1299, category: 'Джинсы', quantity: 18, rating: 4.9, reviews: 342, emoji: '👖' },
    { id: 3, name: 'Спортивные белые кроссовки', description: 'Легкие и удобные кроссовки. Идеальны для спорта и прогулок. Дышащие материалы.', price: 3499, category: 'Обувь', quantity: 12, rating: 4.7, reviews: 289, emoji: '👟' },
    { id: 4, name: 'Красная спортивная футболка', description: 'Спортивная технологичная ткань. Влагоотводящие свойства. Идеально для фитнеса.', price: 799, category: 'Футболки', quantity: 0, rating: 4.6, reviews: 198, emoji: '🏃' },
    { id: 5, name: 'Светлые голубые джинсы', description: 'Модные джинсы со стильными потертостями. Удобный крой. Актуальный тренд сезона.', price: 1199, category: 'Джинсы', quantity: 35, rating: 4.8, reviews: 421, emoji: '👖' },
    { id: 6, name: 'Черные классические ботинки', description: 'Элегантные кожаные ботинки. Универсальные. Подходят к любому стилю одежды.', price: 4999, category: 'Обувь', quantity: 8, rating: 4.9, reviews: 267, emoji: '👞' },
    { id: 7, name: 'Белая минималистичная футболка', description: 'Базовая белая футболка. Идеальна как основа для гардероба. Качественный материал.', price: 499, category: 'Футболки', quantity: 50, rating: 4.5, reviews: 512, emoji: '👕' },
    { id: 8, name: 'Темные зауженные джинсы', description: 'Стильные зауженные джинсы с эффектом потертости. Современный фасон. Удобная посадка.', price: 1399, category: 'Джинсы', quantity: 22, rating: 4.7, reviews: 198, emoji: '👖' },
    { id: 9, name: 'Летние спортивные кроссовки', description: 'Легкие летние кроссовки. Сетчатый материал. Хороший дизайн. Комфортная подошва.', price: 2999, category: 'Обувь', quantity: 31, rating: 4.8, reviews: 276, emoji: '👟' },
    { id: 10, name: 'Энергичная желтая футболка', description: 'Яркая желтая футболка. Привлекает внимание. Качественная ткань. Комфортный фит.', price: 679, category: 'Футболки', quantity: 15, rating: 4.4, reviews: 89, emoji: '👕' },
    { id: 11, name: 'Серые джинсы slim fit', description: 'Скромные серые джинсы. Прилегающий фасон. Идеальны для элегантного образа.', price: 1249, category: 'Джинсы', quantity: 19, rating: 4.6, reviews: 145, emoji: '👖' },
    { id: 12, name: 'Коричневые кожаные туфли', description: 'Классические кожаные туфли. Элегантный дизайн. Удобные для офиса и праздников.', price: 5299, category: 'Обувь', quantity: 5, rating: 4.9, reviews: 223, emoji: '👞' },
];

const DEMO_CATEGORIES = ['Футболки', 'Джинсы', 'Обувь'];

// ============ DOM ЭЛЕМЕНТЫ ============
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');
const productsList = document.getElementById('products-list');
const categoriesList = document.getElementById('categories-list');
const searchResults = document.getElementById('search-results');
const productModal = document.getElementById('product-modal');
const categoryModal = document.getElementById('category-modal');
const viewProductModal = document.getElementById('view-product-modal');
const confirmModal = document.getElementById('confirm-modal');
const productForm = document.getElementById('product-form');
const categoryForm = document.getElementById('category-form');
const sortCategory = document.getElementById('sort-category');
const sortPrice = document.getElementById('sort-price');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const addProductBtn = document.getElementById('add-product-btn');
const addCategoryBtn = document.getElementById('add-category-btn');
const demoBtn = document.getElementById('demo-btn');
const notification = document.getElementById('notification');
const emptyProducts = document.getElementById('empty-products');
const emptyCategories = document.getElementById('empty-categories');

// ============ СОБЫТИЯ ЗАГРУЗКИ ============
document.addEventListener('DOMContentLoaded', () => {
    // Автоматически загружаем демо-данные при первом открытии
    if (isFirstLoad) {
        loadDemoData();
    }
    initializeApp();
    setupEventListeners();
});

function initializeApp() {
    loadCategories();
    loadProducts();
    updateCategorySelect();
}

// ============ ОБРАБОТЧИКИ СОБЫТИЙ ============
function setupEventListeners() {
    // Вкладки
    tabButtons.forEach(button => {
        button.addEventListener('click', switchTab);
    });

    // Кнопки
    addProductBtn.addEventListener('click', addProduct);
    addCategoryBtn.addEventListener('click', addCategory);
    demoBtn.addEventListener('click', loadDemoData);

    // Формы
    productForm.addEventListener('submit', saveProduct);
    categoryForm.addEventListener('submit', saveCategory);

    // Поиск и сортировка
    sortCategory.addEventListener('change', filterProducts);
    sortPrice.addEventListener('change', filterProducts);
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Счётчик символов
    document.getElementById('product-name').addEventListener('input', updateCharCount);
    document.getElementById('product-description').addEventListener('input', updateCharCount);
    document.getElementById('category-name').addEventListener('input', updateCharCount);

    // Закрытие модалей
    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', closeAllModals);
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
}

// ============ ВКЛАДКИ ============
function switchTab(e) {
    const tabName = e.target.closest('.tab-button').dataset.tab;
    
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    e.target.closest('.tab-button').classList.add('active');
    document.getElementById(tabName + '-tab').classList.add('active');
}

// ============ ТОВАРЫ ============
function loadProducts(filteredProducts = products) {
    productsList.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        emptyProducts.style.display = 'block';
        return;
    }
    
    emptyProducts.style.display = 'none';
    
    filteredProducts.forEach(product => {
        productsList.appendChild(createProductCard(product));
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const stockStatus = product.quantity === 0;
    const stockText = product.quantity === 0 ? 'Нет в наличии' : product.quantity < 5 ? `Осталось ${product.quantity}` : 'В наличии';
    const stockClass = stockStatus ? 'out-of-stock' : 'in-stock';
    
    // Генерируем звёзды рейтинга
    const stars = generateStars(product.rating || 4.5);
    
    card.innerHTML = `
        <div class="product-card-image-wrapper">
            <div class="product-card-image">${product.emoji || '🛍️'}</div>
            <div class="product-card-badge ${stockClass}">${stockText}</div>
        </div>
        <div class="product-card-content">
            <h3 class="product-card-title">${product.name}</h3>
            <p class="product-card-description">${product.description}</p>
            
            <div class="product-card-rating">
                <div class="stars">${stars}</div>
                <span class="rating-value">${product.rating || 4.5}</span>
                <span class="reviews-count">(${product.reviews || 0})</span>
            </div>
            
            <div class="product-card-footer">
                <div class="product-card-price">
                    <span class="price-value">${product.price.toLocaleString('ru-RU')} ₽</span>
                </div>
                <button class="btn btn-small" onclick="viewProduct(${product.id})" ${stockStatus ? 'disabled' : ''}>
                    <i class="fas fa-heart"></i> Смотреть
                </button>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => viewProduct(product.id));
    return card;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    let starsHtml = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHtml += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalf) {
            starsHtml += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHtml += '<i class="fas fa-star" style="opacity: 0.3;"></i>';
        }
    }
    
    return starsHtml;
}

function viewProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const viewContent = document.getElementById('view-product-content');
    const stars = generateStars(product.rating || 4.5);
    const isAdmin = false; // В будущем можно добавить проверку прав администратора
    const stockStatus = product.quantity === 0;
    
    viewContent.innerHTML = `
        <div class="product-details">
            <h2>${product.name}</h2>
            
            <div class="product-details-image">
                <div style="font-size: 5em; display: flex; align-items: center; justify-content: center; height: 300px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 15px; color: white;">
                    ${product.emoji || '🛍️'}
                </div>
            </div>
            
            <div class="product-details-rating">
                <div class="rating-stars">${stars}</div>
                <span class="rating-text">${product.rating || 4.5} из 5</span>
                <span class="reviews-text">${product.reviews || 0} отзывов</span>
            </div>
            
            <div class="product-details-price">
                <span class="big-price">${product.price.toLocaleString('ru-RU')} ₽</span>
            </div>
            
            <div class="product-details-info">
                <div class="info-row">
                    <span class="info-label">Категория:</span>
                    <span class="info-value">${product.category}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Наличие:</span>
                    <span class="info-value" style="${stockStatus ? 'color: #e74c3c;' : 'color: #27ae60;'}">
                        ${stockStatus ? 'На складе нет' : `В наличии: ${product.quantity} шт.`}
                    </span>
                </div>
            </div>
            
            <div class="product-details-description">
                <h3>Описание товара</h3>
                <p>${product.description}</p>
            </div>
            
            <div class="product-details-actions">
                ${!stockStatus ? `<button class="btn btn-primary btn-large"><i class="fas fa-shopping-cart"></i> Добавить в корзину</button>` : ''}
                <button class="btn btn-large"><i class="fas fa-phone"></i> Связаться с продавцом</button>
            </div>
        </div>
    `;
    
    openModal('#view-product-modal');
}

function addProduct() {
    resetProductForm();
    document.getElementById('modal-title').textContent = 'Добавить новый товар';
    openModal('#product-modal');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-description').value = product.description;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-quantity').value = product.quantity;
    productForm.dataset.editingId = id;
    
    document.getElementById('modal-title').textContent = 'Редактировать товар';
    openModal('#product-modal');
    
    updateCharCount();
}

function saveProduct(e) {
    e.preventDefault();
    
    const product = {
        id: productForm.dataset.editingId ? parseInt(productForm.dataset.editingId) : Date.now(),
        name: document.getElementById('product-name').value.trim(),
        description: document.getElementById('product-description').value.trim(),
        price: parseFloat(document.getElementById('product-price').value),
        category: document.getElementById('product-category').value,
        quantity: parseInt(document.getElementById('product-quantity').value)
    };
    
    if (!product.name || !product.description || !product.category) {
        showNotification('Заполните все обязательные поля', 'error');
        return;
    }
    
    const editingId = productForm.dataset.editingId;
    
    if (editingId) {
        const index = products.findIndex(p => p.id === parseInt(editingId));
        if (index !== -1) {
            products[index] = product;
            showNotification('Товар успешно обновлён', 'success');
        }
    } else {
        products.push(product);
        showNotification('Товар успешно добавлен', 'success');
    }
    
    saveProducts();
    loadProducts();
    filterProducts();
    updateCategorySelect();
    closeModal('#product-modal');
    resetProductForm();
}

function confirmDelete(id, name) {
    document.getElementById('confirm-message').textContent = 
        `Вы уверены, что хотите удалить товар "${name}"? Это действие невозможно отменить.`;
    
    document.getElementById('confirm-btn').onclick = () => {
        deleteProduct(id);
        closeModal('#confirm-modal');
    };
    
    openModal('#confirm-modal');
}

function deleteProduct(id) {
    const product = products.find(p => p.id === id);
    products = products.filter(p => p.id !== id);
    saveProducts();
    loadProducts();
    filterProducts();
    showNotification(`Товар "${product.name}" удалён`, 'success');
}

function filterProducts() {
    let filtered = products;
    
    if (sortCategory.value) {
        filtered = filtered.filter(p => p.category === sortCategory.value);
    }
    
    if (sortPrice.value === 'asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortPrice.value === 'desc') {
        filtered.sort((a, b) => b.price - a.price);
    }
    
    loadProducts(filtered);
}

// ============ КАТЕГОРИИ ============
function loadCategories() {
    categoriesList.innerHTML = '';
    
    if (categories.length === 0) {
        emptyCategories.style.display = 'block';
        return;
    }
    
    emptyCategories.style.display = 'none';
    
    categories.forEach(category => {
        categoriesList.appendChild(createCategoryCard(category));
    });
}

function createCategoryCard(category) {
    const card = document.createElement('div');
    card.className = 'category-card';
    card.innerHTML = `
        <h3>📂 ${category}</h3>
        <p style="color: #666; margin-bottom: 15px; font-size: 0.9em;">
            ${products.filter(p => p.category === category).length} товаров
        </p>
        <div class="category-actions">
            <button class="btn btn-danger" onclick="confirmDeleteCategory('${category}')">
                <i class="fas fa-trash"></i> Удалить
            </button>
        </div>
    `;
    return card;
}

function addCategory() {
    document.getElementById('category-name').value = '';
    openModal('#category-modal');
}

function saveCategory(e) {
    e.preventDefault();
    
    const categoryName = document.getElementById('category-name').value.trim();
    
    if (!categoryName) {
        showNotification('Введите название категории', 'error');
        return;
    }
    
    if (categories.includes(categoryName)) {
        showNotification('Эта категория уже существует', 'error');
        return;
    }
    
    categories.push(categoryName);
    saveCategories();
    loadCategories();
    updateCategorySelect();
    closeModal('#category-modal');
    document.getElementById('category-name').value = '';
    showNotification(`Категория "${categoryName}" создана`, 'success');
}

function confirmDeleteCategory(category) {
    const count = products.filter(p => p.category === category).length;
    
    document.getElementById('confirm-message').textContent = 
        count > 0 
            ? `В категории "${category}" находится ${count} товаров. Они не будут удалены, только категория.` 
            : `Вы уверены, что хотите удалить категорию "${category}"?`;
    
    document.getElementById('confirm-btn').textContent = '🗑️ Удалить категорию';
    
    document.getElementById('confirm-btn').onclick = () => {
        deleteCategory(category);
        closeModal('#confirm-modal');
    };
    
    openModal('#confirm-modal');
}

function deleteCategory(category) {
    categories = categories.filter(c => c !== category);
    saveCategories();
    loadCategories();
    updateCategorySelect();
    showNotification(`Категория "${category}" удалена`, 'success');
}

// ============ ПОИСК ============
function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (!query) {
        searchResults.innerHTML = '<div class="empty-state"><i class="fas fa-search"></i><p>Введите поисковый запрос</p></div>';
        return;
    }
    
    const results = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="empty-state"><i class="fas fa-inbox"></i><p>Товары не найдены</p></div>';
        return;
    }
    
    searchResults.innerHTML = '';
    results.forEach(product => {
        searchResults.appendChild(createProductCard(product));
    });
}

// ============ ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ============
function updateCategorySelect() {
    sortCategory.innerHTML = '<option value="">📋 Все категории</option>';
    const productCategorySelect = document.getElementById('product-category');
    productCategorySelect.innerHTML = '<option value="">Выберите категорию</option>';
    
    categories.forEach(category => {
        const opt1 = document.createElement('option');
        opt1.value = category;
        opt1.textContent = category;
        sortCategory.appendChild(opt1);
        
        const opt2 = document.createElement('option');
        opt2.value = category;
        opt2.textContent = category;
        productCategorySelect.appendChild(opt2);
    });
}

function updateCharCount(e) {
    if (!e) {
        const nameInput = document.getElementById('product-name');
        const descInput = document.getElementById('product-description');
        const catInput = document.getElementById('category-name');
        
        if (nameInput) {
            const nameCount = nameInput.closest('.form-group').querySelector('.char-count');
            if (nameCount) nameCount.textContent = `${nameInput.value.length}/100`;
        }
        
        if (descInput) {
            const descCount = descInput.closest('.form-group').querySelector('.char-count');
            if (descCount) descCount.textContent = `${descInput.value.length}/500`;
        }
        
        if (catInput) {
            const catCount = catInput.closest('.form-group').querySelector('.char-count');
            if (catCount) catCount.textContent = `${catInput.value.length}/50`;
        }
    } else {
        const formGroup = e.target.closest('.form-group');
        const charCount = formGroup.querySelector('.char-count');
        if (charCount) {
            const max = e.target.maxLength;
            charCount.textContent = `${e.target.value.length}/${max}`;
        }
    }
}

function resetProductForm() {
    productForm.reset();
    delete productForm.dataset.editingId;
    updateCharCount();
}

function saveProducts() {
    localStorage.setItem('products', JSON.stringify(products));
}

function saveCategories() {
    localStorage.setItem('categories', JSON.stringify(categories));
}

function openModal(selector) {
    const modal = document.querySelector(selector);
    if (modal) {
        modal.style.display = 'flex';
        modal.classList.add('show');
    }
}

function closeModal(selector) {
    const modal = document.querySelector(selector);
    if (modal) {
        modal.style.display = 'none';
        modal.classList.remove('show');
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
        modal.classList.remove('show');
    });
}

function showNotification(message, type = 'info') {
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ============ ДЕМО ДАННЫЕ ============
function loadDemoData() {
    categories = [...DEMO_CATEGORIES];
    products = [...DEMO_PRODUCTS];
    
    saveProducts();
    saveCategories();
    loadCategories();
    loadProducts();
    updateCategorySelect();
    filterProducts();
    
    showNotification('🎉 Демо-данные загружены! Добро пожаловать в ShopManager!', 'success');
}