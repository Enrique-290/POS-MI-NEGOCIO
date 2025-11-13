// Mi Negocio - Web App JavaScript
class MiNegocioApp {
    constructor() {
        this.products = JSON.parse(localStorage.getItem('products')) || [];
        this.sales = JSON.parse(localStorage.getItem('sales')) || [];
        this.customers = JSON.parse(localStorage.getItem('customers')) || [];
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.settings = JSON.parse(localStorage.getItem('settings')) || {
            businessName: 'Mi Negocio',
            taxRate: 16,
            currency: 'USD'
        };
        
        this.currentEditingProduct = null;
        this.currentEditingCustomer = null;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadSampleData();
        this.updateDashboard();
        this.renderProducts();
        this.renderCustomers();
        this.initializeCharts();
        this.updateCart();
        this.applySettings();
        
        // Show dashboard by default
        this.showSection('dashboard');
    }
    
    bindEvents() {
        // Navigation
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.showSection(section);
            });
        });
        
        // Mobile menu toggle
        document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('open');
        });
        
        // Product modal
        document.getElementById('add-new-btn').addEventListener('click', () => {
            this.openProductModal();
        });
        
        document.getElementById('close-product-modal').addEventListener('click', () => {
            this.closeProductModal();
        });
        
        document.getElementById('cancel-product').addEventListener('click', () => {
            this.closeProductModal();
        });
        
        document.getElementById('product-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProduct();
        });
        
        // Customer modal
        document.getElementById('add-customer-btn').addEventListener('click', () => {
            this.openCustomerModal();
        });
        
        document.getElementById('close-customer-modal').addEventListener('click', () => {
            this.closeCustomerModal();
        });
        
        document.getElementById('cancel-customer').addEventListener('click', () => {
            this.closeCustomerModal();
        });
        
        document.getElementById('customer-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveCustomer();
        });
        
        // Sales
        document.getElementById('checkout-btn').addEventListener('click', () => {
            this.completeSale();
        });
        
        // Settings
        document.getElementById('save-settings').addEventListener('click', () => {
            this.saveSettings();
        });
        
        document.getElementById('export-data').addEventListener('click', () => {
            this.exportData();
        });
        
        document.getElementById('import-data').addEventListener('click', () => {
            document.getElementById('import-file').click();
        });
        
        document.getElementById('import-file').addEventListener('change', (e) => {
            this.importData(e.target.files[0]);
        });
        
        document.getElementById('clear-data').addEventListener('click', () => {
            if (confirm('¿Estás seguro de que quieres eliminar todos los datos?')) {
                this.clearAllData();
            }
        });
        
        // Search filters
        document.getElementById('product-search').addEventListener('input', (e) => {
            this.filterProducts(e.target.value);
        });
        
        document.getElementById('category-filter').addEventListener('change', (e) => {
            this.filterProductsByCategory(e.target.value);
        });
        
        document.getElementById('sale-product-search').addEventListener('input', (e) => {
            this.filterSaleProducts(e.target.value);
        });
        
        document.getElementById('customer-search').addEventListener('input', (e) => {
            this.filterCustomers(e.target.value);
        });
        
        // Receipt modal
        document.getElementById('close-receipt-modal').addEventListener('click', () => {
            this.closeReceiptModal();
        });
        
        document.getElementById('print-receipt').addEventListener('click', () => {
            this.printReceipt();
        });
        
        document.getElementById('download-receipt').addEventListener('click', () => {
            this.downloadReceipt();
        });
        
        // Close modals when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('show');
                }
            });
        });
    }
    
    loadSampleData() {
        if (this.products.length === 0) {
            const sampleProducts = [
                {
                    id: 'prod_1',
                    name: 'Laptop Dell Inspiron',
                    category: 'electronica',
                    price: 899.99,
                    stock: 15,
                    description: 'Laptop de alto rendimiento para trabajo y estudio',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'prod_2',
                    name: 'Camisa de Algodón',
                    category: 'ropa',
                    price: 29.99,
                    stock: 3,
                    description: 'Camisa cómoda de algodón 100%',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'prod_3',
                    name: 'Café Orgánico 500g',
                    category: 'alimentos',
                    price: 12.99,
                    stock: 25,
                    description: 'Café de origen orgánico y comercio justo',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'prod_4',
                    name: 'Juego de Toallas',
                    category: 'hogar',
                    price: 39.99,
                    stock: 8,
                    description: 'Set de 4 toallas de baño de alta calidad',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'prod_5',
                    name: 'Smartphone Samsung',
                    category: 'electronica',
                    price: 599.99,
                    stock: 0,
                    description: 'Smartphone con cámara de alta resolución',
                    createdAt: new Date().toISOString()
                }
            ];
            
            this.products = sampleProducts;
            this.saveToStorage('products', this.products);
        }
        
        if (this.customers.length === 0) {
            const sampleCustomers = [
                {
                    id: 'cust_1',
                    name: 'Juan Pérez',
                    email: 'juan@example.com',
                    phone: '555-0123',
                    address: 'Calle Principal 123',
                    purchases: 3,
                    totalSpent: 245.97,
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'cust_2',
                    name: 'María García',
                    email: 'maria@example.com',
                    phone: '555-0124',
                    address: 'Avenida Central 456',
                    purchases: 1,
                    totalSpent: 29.99,
                    createdAt: new Date().toISOString()
                }
            ];
            
            this.customers = sampleCustomers;
            this.saveToStorage('customers', this.customers);
        }
    }
    
    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        // Show selected section
        document.getElementById(sectionName).classList.add('active');
        
        // Update navigation
        document.querySelectorAll('.sidebar-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
        
        // Update header
        const titles = {
            dashboard: { title: 'Dashboard', subtitle: 'Resumen general de tu negocio' },
            products: { title: 'Productos', subtitle: 'Gestión de inventario' },
            sales: { title: 'Ventas', subtitle: 'Punto de venta y carrito' },
            reports: { title: 'Reportes', subtitle: 'Análisis y estadísticas' },
            customers: { title: 'Clientes', subtitle: 'Gestión de clientes' },
            settings: { title: 'Configuración', subtitle: 'Ajustes del sistema' }
        };
        
        document.getElementById('section-title').textContent = titles[sectionName].title;
        document.getElementById('section-subtitle').textContent = titles[sectionName].subtitle;
        
        // Update add button
        const addBtn = document.getElementById('add-new-btn');
        if (sectionName === 'products') {
            addBtn.style.display = 'inline-flex';
            addBtn.innerHTML = '<i class="fas fa-plus mr-2"></i>Agregar Producto';
        } else if (sectionName === 'customers') {
            addBtn.style.display = 'inline-flex';
            addBtn.innerHTML = '<i class="fas fa-plus mr-2"></i>Agregar Cliente';
        } else {
            addBtn.style.display = 'none';
        }
        
        // Close mobile menu
        document.getElementById('sidebar').classList.remove('open');
        
        // Update content based on section
        if (sectionName === 'sales') {
            this.renderSaleProducts();
        } else if (sectionName === 'reports') {
            this.updateCharts();
        }
    }
    
    updateDashboard() {
        const totalProducts = this.products.length;
        const totalSales = this.sales.reduce((sum, sale) => sum + sale.total, 0);
        const totalCustomers = this.customers.length;
        const lowStock = this.products.filter(p => p.stock <= 5 && p.stock > 0).length;
        
        document.getElementById('total-products').textContent = totalProducts;
        document.getElementById('total-sales').textContent = this.formatCurrency(totalSales);
        document.getElementById('total-customers').textContent = totalCustomers;
        document.getElementById('low-stock').textContent = lowStock;
        
        // Recent sales
        const recentSales = this.sales.slice(-5).reverse();
        const recentSalesHtml = recentSales.map(sale => `
            <div class="flex justify-between items-center py-2 border-b">
                <div>
                    <p class="font-medium">${this.getCustomerName(sale.customerId)}</p>
                    <p class="text-sm text-gray-600">${new Date(sale.date).toLocaleDateString()}</p>
                </div>
                <p class="font-bold">${this.formatCurrency(sale.total)}</p>
            </div>
        `).join('') || '<p class="text-gray-500 text-center py-4">No hay ventas recientes</p>';
        
        document.getElementById('recent-sales').innerHTML = recentSalesHtml;
        
        // Low stock products
        const lowStockProducts = this.products.filter(p => p.stock <= 5 && p.stock > 0).slice(0, 5);
        const lowStockHtml = lowStockProducts.map(product => `
            <div class="flex justify-between items-center py-2 border-b">
                <div>
                    <p class="font-medium">${product.name}</p>
                    <p class="text-sm text-gray-600">${product.category}</p>
                </div>
                <p class="font-bold text-orange-500">${product.stock} unid.</p>
            </div>
        `).join('') || '<p class="text-gray-500 text-center py-4">No hay productos con stock bajo</p>';
        
        document.getElementById('low-stock-products').innerHTML = lowStockHtml;
    }
    
    renderProducts() {
        const grid = document.getElementById('products-grid');
        const products = this.products.filter(product => {
            const searchTerm = document.getElementById('product-search').value.toLowerCase();
            const categoryFilter = document.getElementById('category-filter').value;
            
            const matchesSearch = !searchTerm || 
                product.name.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm);
            
            const matchesCategory = !categoryFilter || product.category === categoryFilter;
            
            return matchesSearch && matchesCategory;
        });
        
        const html = products.map(product => {
            const stockClass = product.stock === 0 ? 'out-of-stock' : 
                              product.stock <= 5 ? 'low-stock' : '';
            
            return `
                <div class="card p-4 ${stockClass}">
                    <div class="flex justify-between items-start mb-3">
                        <h4 class="font-bold text-lg">${product.name}</h4>
                        <div class="flex space-x-2">
                            <button onclick="app.editProduct('${product.id}')" class="text-blue-500 hover:text-blue-700">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="app.deleteProduct('${product.id}')" class="text-red-500 hover:text-red-700">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <p class="text-gray-600 text-sm mb-2">${product.description}</p>
                    <div class="flex justify-between items-center mb-3">
                        <span class="text-sm bg-gray-100 px-2 py-1 rounded">${product.category}</span>
                        <span class="font-bold text-xl">${this.formatCurrency(product.price)}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-600">Stock: ${product.stock}</span>
                        <button onclick="app.addToCart('${product.id}')" 
                                class="btn-primary text-sm px-3 py-1" 
                                ${product.stock === 0 ? 'disabled' : ''}>
                            <i class="fas fa-cart-plus mr-1"></i>Agregar
                        </button>
                    </div>
                </div>
            `;
        }).join('') || '<p class="col-span-full text-center text-gray-500 py-8">No hay productos para mostrar</p>';
        
        grid.innerHTML = html;
    }
    
    renderSaleProducts() {
        const container = document.getElementById('sale-products-list');
        const products = this.products.filter(product => product.stock > 0);
        
        const html = products.map(product => `
            <div class="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                <div class="flex-1">
                    <h4 class="font-medium">${product.name}</h4>
                    <p class="text-sm text-gray-600">${product.category} • Stock: ${product.stock}</p>
                    <p class="font-bold">${this.formatCurrency(product.price)}</p>
                </div>
                <button onclick="app.addToCart('${product.id}')" 
                        class="btn-primary px-3 py-1 text-sm">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
        `).join('') || '<p class="text-center text-gray-500 py-8">No hay productos disponibles para la venta</p>';
        
        container.innerHTML = html;
    }
    
    renderCustomers() {
        const tbody = document.getElementById('customers-table');
        const customers = this.customers.filter(customer => {
            const searchTerm = document.getElementById('customer-search').value.toLowerCase();
            return !searchTerm || 
                customer.name.toLowerCase().includes(searchTerm) ||
                customer.email.toLowerCase().includes(searchTerm);
        });
        
        const html = customers.map(customer => `
            <tr class="border-b hover:bg-gray-50">
                <td class="py-3">${customer.name}</td>
                <td class="py-3">${customer.email || '-'}</td>
                <td class="py-3">${customer.phone || '-'}</td>
                <td class="py-3">${customer.purchases || 0}</td>
                <td class="py-3">
                    <div class="flex space-x-2">
                        <button onclick="app.editCustomer('${customer.id}')" class="text-blue-500 hover:text-blue-700">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button onclick="app.deleteCustomer('${customer.id}')" class="text-red-500 hover:text-red-700">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('') || '<tr><td colspan="5" class="text-center py-8 text-gray-500">No hay clientes registrados</td></tr>';
        
        tbody.innerHTML = html;
    }
    
    openProductModal(productId = null) {
        const modal = document.getElementById('product-modal');
        const form = document.getElementById('product-form');
        const title = modal.querySelector('h3');
        
        if (productId) {
            const product = this.products.find(p => p.id === productId);
            if (product) {
                title.textContent = 'Editar Producto';
                document.getElementById('product-name').value = product.name;
                document.getElementById('product-category').value = product.category;
                document.getElementById('product-price').value = product.price;
                document.getElementById('product-stock').value = product.stock;
                document.getElementById('product-description').value = product.description;
                this.currentEditingProduct = productId;
            }
        } else {
            title.textContent = 'Agregar Producto';
            form.reset();
            this.currentEditingProduct = null;
        }
        
        modal.classList.add('show');
    }
    
    closeProductModal() {
        document.getElementById('product-modal').classList.remove('show');
        this.currentEditingProduct = null;
    }
    
    saveProduct() {
        const formData = {
            name: document.getElementById('product-name').value,
            category: document.getElementById('product-category').value,
            price: parseFloat(document.getElementById('product-price').value),
            stock: parseInt(document.getElementById('product-stock').value),
            description: document.getElementById('product-description').value
        };
        
        if (this.currentEditingProduct) {
            // Edit existing product
            const index = this.products.findIndex(p => p.id === this.currentEditingProduct);
            if (index !== -1) {
                this.products[index] = { ...this.products[index], ...formData };
            }
        } else {
            // Add new product
            const newProduct = {
                id: 'prod_' + Date.now(),
                ...formData,
                createdAt: new Date().toISOString()
            };
            this.products.push(newProduct);
        }
        
        this.saveToStorage('products', this.products);
        this.closeProductModal();
        this.updateDashboard();
        this.renderProducts();
        this.renderSaleProducts();
        
        this.showNotification('Producto guardado exitosamente', 'success');
    }
    
    deleteProduct(productId) {
        if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
            this.products = this.products.filter(p => p.id !== productId);
            this.saveToStorage('products', this.products);
            this.updateDashboard();
            this.renderProducts();
            this.renderSaleProducts();
            this.showNotification('Producto eliminado', 'success');
        }
    }
    
    editProduct(productId) {
        this.openProductModal(productId);
    }
    
    openCustomerModal(customerId = null) {
        const modal = document.getElementById('customer-modal');
        const form = document.getElementById('customer-form');
        const title = modal.querySelector('h3');
        
        if (customerId) {
            const customer = this.customers.find(c => c.id === customerId);
            if (customer) {
                title.textContent = 'Editar Cliente';
                document.getElementById('customer-name').value = customer.name;
                document.getElementById('customer-email').value = customer.email || '';
                document.getElementById('customer-phone').value = customer.phone || '';
                document.getElementById('customer-address').value = customer.address || '';
                this.currentEditingCustomer = customerId;
            }
        } else {
            title.textContent = 'Agregar Cliente';
            form.reset();
            this.currentEditingCustomer = null;
        }
        
        modal.classList.add('show');
    }
    
    closeCustomerModal() {
        document.getElementById('customer-modal').classList.remove('show');
        this.currentEditingCustomer = null;
    }
    
    saveCustomer() {
        const formData = {
            name: document.getElementById('customer-name').value,
            email: document.getElementById('customer-email').value,
            phone: document.getElementById('customer-phone').value,
            address: document.getElementById('customer-address').value
        };
        
        if (this.currentEditingCustomer) {
            // Edit existing customer
            const index = this.customers.findIndex(c => c.id === this.currentEditingCustomer);
            if (index !== -1) {
                this.customers[index] = { ...this.customers[index], ...formData };
            }
        } else {
            // Add new customer
            const newCustomer = {
                id: 'cust_' + Date.now(),
                ...formData,
                purchases: 0,
                totalSpent: 0,
                createdAt: new Date().toISOString()
            };
            this.customers.push(newCustomer);
        }
        
        this.saveToStorage('customers', this.customers);
        this.closeCustomerModal();
        this.updateDashboard();
        this.renderCustomers();
        
        this.showNotification('Cliente guardado exitosamente', 'success');
    }
    
    deleteCustomer(customerId) {
        if (confirm('¿Estás seguro de que quieres eliminar este cliente?')) {
            this.customers = this.customers.filter(c => c.id !== customerId);
            this.saveToStorage('customers', this.customers);
            this.updateDashboard();
            this.renderCustomers();
            this.showNotification('Cliente eliminado', 'success');
        }
    }
    
    editCustomer(customerId) {
        this.openCustomerModal(customerId);
    }
    
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product || product.stock <= 0) return;
        
        const existingItem = this.cart.find(item => item.productId === productId);
        
        if (existingItem) {
            if (existingItem.quantity < product.stock) {
                existingItem.quantity += 1;
            } else {
                this.showNotification('No hay suficiente stock disponible', 'error');
                return;
            }
        } else {
            this.cart.push({
                productId: productId,
                quantity: 1,
                price: product.price,
                name: product.name
            });
        }
        
        this.saveToStorage('cart', this.cart);
        this.updateCart();
        this.showNotification('Producto agregado al carrito', 'success');
    }
    
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.productId !== productId);
        this.saveToStorage('cart', this.cart);
        this.updateCart();
    }
    
    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.productId === productId);
        const product = this.products.find(p => p.id === productId);
        
        if (item && product) {
            const newQuantity = parseInt(quantity);
            if (newQuantity <= 0) {
                this.removeFromCart(productId);
            } else if (newQuantity <= product.stock) {
                item.quantity = newQuantity;
                this.saveToStorage('cart', this.cart);
                this.updateCart();
            } else {
                this.showNotification('No hay suficiente stock disponible', 'error');
            }
        }
    }
    
    updateCart() {
        const container = document.getElementById('cart-items');
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * (this.settings.taxRate / 100);
        const total = subtotal + tax;
        
        if (this.cart.length === 0) {
            container.innerHTML = '<p class="text-gray-500 text-center py-8">No hay productos en el carrito</p>';
        } else {
            const html = this.cart.map(item => `
                <div class="cart-item flex items-center justify-between">
                    <div class="flex-1">
                        <p class="font-medium">${item.name}</p>
                        <p class="text-sm text-gray-600">${this.formatCurrency(item.price)} c/u</p>
                    </div>
                    <div class="flex items-center space-x-2">
                        <input type="number" value="${item.quantity}" min="1" max="99" 
                               class="w-16 px-2 py-1 border rounded text-center"
                               onchange="app.updateCartQuantity('${item.productId}', this.value)">
                        <button onclick="app.removeFromCart('${item.productId}')" 
                                class="text-red-500 hover:text-red-700">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');
            
            container.innerHTML = html;
        }
        
        document.getElementById('cart-subtotal').textContent = this.formatCurrency(subtotal);
        document.getElementById('cart-tax').textContent = this.formatCurrency(tax);
        document.getElementById('cart-total').textContent = this.formatCurrency(total);
        
        const checkoutBtn = document.getElementById('checkout-btn');
        checkoutBtn.disabled = this.cart.length === 0;
    }
    
    completeSale() {
        if (this.cart.length === 0) return;
        
        // Check stock availability
        for (const item of this.cart) {
            const product = this.products.find(p => p.id === item.productId);
            if (!product || product.stock < item.quantity) {
                this.showNotification(`Stock insuficiente para ${item.name}`, 'error');
                return;
            }
        }
        
        // Update stock
        for (const item of this.cart) {
            const productIndex = this.products.findIndex(p => p.id === item.productId);
            if (productIndex !== -1) {
                this.products[productIndex].stock -= item.quantity;
            }
        }
        
        // Create sale record
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * (this.settings.taxRate / 100);
        const total = subtotal + tax;
        
        const sale = {
            id: 'sale_' + Date.now(),
            items: [...this.cart],
            subtotal: subtotal,
            tax: tax,
            total: total,
            date: new Date().toISOString(),
            customerId: null // Could be enhanced to select customer
        };
        
        this.sales.push(sale);
        
        // Clear cart
        this.cart = [];
        
        this.saveToStorage('products', this.products);
        this.saveToStorage('sales', this.sales);
        this.saveToStorage('cart', this.cart);
        
        this.updateDashboard();
        this.renderProducts();
        this.renderSaleProducts();
        this.updateCart();
        this.updateCharts();
        
        // Show receipt
        this.showReceipt(sale);
        
        this.showNotification('Venta completada exitosamente', 'success');
    }
    
    showReceipt(sale) {
        const modal = document.getElementById('receipt-modal');
        const content = document.getElementById('receipt-content');
        
        const itemsHtml = sale.items.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>${this.formatCurrency(item.price)}</td>
                <td>${this.formatCurrency(item.price * item.quantity)}</td>
            </tr>
        `).join('');
        
        const receiptHtml = `
            <div class="text-center mb-4">
                <h2 class="text-xl font-bold">${this.settings.businessName}</h2>
                <p class="text-sm text-gray-600">Recibo de Venta</p>
                <p class="text-sm text-gray-600">${new Date(sale.date).toLocaleString()}</p>
            </div>
            
            <table class="w-full mb-4">
                <thead>
                    <tr class="border-b">
                        <th class="text-left">Producto</th>
                        <th class="text-center">Cant.</th>
                        <th class="text-right">Precio</th>
                        <th class="text-right">Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHtml}
                </tbody>
            </table>
            
            <div class="border-t pt-4">
                <div class="flex justify-between mb-2">
                    <span>Subtotal:</span>
                    <span>${this.formatCurrency(sale.subtotal)}</span>
                </div>
                <div class="flex justify-between mb-2">
                    <span>IVA (${this.settings.taxRate}%):</span>
                    <span>${this.formatCurrency(sale.tax)}</span>
                </div>
                <div class="flex justify-between text-xl font-bold border-t pt-2">
                    <span>Total:</span>
                    <span>${this.formatCurrency(sale.total)}</span>
                </div>
            </div>
        `;
        
        content.innerHTML = receiptHtml;
        modal.classList.add('show');
    }
    
    closeReceiptModal() {
        document.getElementById('receipt-modal').classList.remove('show');
    }
    
    printReceipt() {
        window.print();
    }
    
    downloadReceipt() {
        this.showNotification('Función de descarga PDF no implementada', 'info');
    }
    
    initializeCharts() {
        // Sales chart
        const salesChartElement = document.getElementById('sales-chart');
        if (salesChartElement) {
            const salesChart = echarts.init(salesChartElement);
            
            // Generate sample data for the last 7 days
            const dates = [];
            const salesData = [];
            
            for (let i = 6; i >= 0; i--) {
                const date = new Date();
                date.setDate(date.getDate() - i);
                dates.push(date.toLocaleDateString());
                
                // Calculate sales for this day
                const daySales = this.sales.filter(sale => {
                    const saleDate = new Date(sale.date);
                    return saleDate.toDateString() === date.toDateString();
                }).reduce((sum, sale) => sum + sale.total, 0);
                
                salesData.push(daySales);
            }
            
            const salesOption = {
                title: {
                    text: 'Ventas de los últimos 7 días',
                    textStyle: { fontSize: 14 }
                },
                tooltip: {
                    trigger: 'axis',
                    formatter: '{b}: {c}'
                },
                xAxis: {
                    type: 'category',
                    data: dates
                },
                yAxis: {
                    type: 'value'
                },
                series: [{
                    data: salesData,
                    type: 'line',
                    smooth: true,
                    itemStyle: {
                        color: '#2d5a3d'
                    }
                }]
            };
            
            salesChart.setOption(salesOption);
        }
        
        // Products chart
        const productsChartElement = document.getElementById('products-chart');
        if (productsChartElement) {
            const productsChart = echarts.init(productsChartElement);
            
            // Get top 5 products by sales
            const productSales = {};
            this.sales.forEach(sale => {
                sale.items.forEach(item => {
                    productSales[item.name] = (productSales[item.name] || 0) + item.quantity;
                });
            });
            
            const sortedProducts = Object.entries(productSales)
                .sort(([,a], [,b]) => b - a)
                .slice(0, 5);
            
            const productsOption = {
                title: {
                    text: 'Productos más vendidos',
                    textStyle: { fontSize: 14 }
                },
                tooltip: {
                    trigger: 'item',
                    formatter: '{a} <br/>{b}: {c} ({d}%)'
                },
                series: [{
                    name: 'Ventas',
                    type: 'pie',
                    radius: '70%',
                    data: sortedProducts.map(([name, quantity]) => ({
                        value: quantity,
                        name: name
                    })),
                    itemStyle: {
                        color: function(params) {
                            const colors = ['#2d5a3d', '#4a7c59', '#6b9b7a', '#8fb99c', '#b4d7be'];
                            return colors[params.dataIndex % colors.length];
                        }
                    }
                }]
            };
            
            productsChart.setOption(productsOption);
        }
    }
    
    updateCharts() {
        this.initializeCharts();
        
        // Update summary stats
        const totalRevenue = this.sales.reduce((sum, sale) => sum + sale.total, 0);
        const totalTransactions = this.sales.length;
        const avgTransaction = totalTransactions > 0 ? totalRevenue / totalTransactions : 0;
        
        document.getElementById('total-revenue').textContent = this.formatCurrency(totalRevenue);
        document.getElementById('total-transactions').textContent = totalTransactions;
        document.getElementById('avg-transaction').textContent = this.formatCurrency(avgTransaction);
    }
    
    saveSettings() {
        this.settings.businessName = document.getElementById('business-name').value;
        this.settings.taxRate = parseFloat(document.getElementById('tax-rate').value);
        this.settings.currency = document.getElementById('currency').value;
        
        this.saveToStorage('settings', this.settings);
        this.applySettings();
        this.showNotification('Configuración guardada exitosamente', 'success');
    }
    
    applySettings() {
        document.getElementById('business-name').value = this.settings.businessName;
        document.getElementById('tax-rate').value = this.settings.taxRate;
        document.getElementById('currency').value = this.settings.currency;
        
        // Update cart if needed
        this.updateCart();
    }
    
    exportData() {
        const data = {
            products: this.products,
            sales: this.sales,
            customers: this.customers,
            settings: this.settings,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `mi-negocio-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification('Datos exportados exitosamente', 'success');
    }
    
    importData(file) {
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                
                if (data.products) this.products = data.products;
                if (data.sales) this.sales = data.sales;
                if (data.customers) this.customers = data.customers;
                if (data.settings) this.settings = data.settings;
                
                this.saveToStorage('products', this.products);
                this.saveToStorage('sales', this.sales);
                this.saveToStorage('customers', this.customers);
                this.saveToStorage('settings', this.settings);
                
                this.updateDashboard();
                this.renderProducts();
                this.renderCustomers();
                this.updateCharts();
                this.applySettings();
                
                this.showNotification('Datos importados exitosamente', 'success');
            } catch (error) {
                this.showNotification('Error al importar los datos', 'error');
            }
        };
        reader.readAsText(file);
    }
    
    clearAllData() {
        localStorage.clear();
        location.reload();
    }
    
    filterProducts(searchTerm) {
        this.renderProducts();
    }
    
    filterProductsByCategory(category) {
        this.renderProducts();
    }
    
    filterSaleProducts(searchTerm) {
        // This could be enhanced to filter products in the sale section
        this.renderSaleProducts();
    }
    
    filterCustomers(searchTerm) {
        this.renderCustomers();
    }
    
    getCustomerName(customerId) {
        if (!customerId) return 'Cliente General';
        const customer = this.customers.find(c => c.id === customerId);
        return customer ? customer.name : 'Cliente Desconocido';
    }
    
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: this.settings.currency
        }).format(amount);
    }
    
    saveToStorage(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg text-white max-w-sm ${
            type === 'success' ? 'bg-green-500' :
            type === 'error' ? 'bg-red-500' :
            type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
        }`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
            notification.style.opacity = '1';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            notification.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize the app
const app = new MiNegocioApp();