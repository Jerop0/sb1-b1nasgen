const products = [
  {
    id: 1,
    name: "Premium Cotton T-Shirt",
    category: "men",
    price: 45,
    image: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Ultra-soft premium cotton t-shirt with a modern fit. Perfect for everyday wear with breathable fabric and durable construction."
  },
  {
    id: 2,
    name: "Classic Denim Jacket",
    category: "women",
    price: 120,
    image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Timeless denim jacket with a flattering silhouette. Features multiple pockets and premium stitching for lasting quality."
  },
  {
    id: 3,
    name: "Urban Hoodie",
    category: "men",
    price: 85,
    image: "https://images.pexels.com/photos/2232661/pexels-photo-2232661.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Comfortable urban hoodie made from soft fleece material. Ideal for casual outings with adjustable hood and kangaroo pocket."
  },
  {
    id: 4,
    name: "Summer Floral Dress",
    category: "women",
    price: 95,
    image: "https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Elegant summer dress with vibrant floral patterns. Lightweight fabric perfect for warm weather occasions."
  },
  {
    id: 5,
    name: "Kids Adventure Jacket",
    category: "kids",
    price: 65,
    image: "https://images.pexels.com/photos/8159657/pexels-photo-8159657.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Durable and cozy jacket designed for active kids. Water-resistant with multiple pockets for outdoor adventures."
  },
  {
    id: 6,
    name: "Slim Fit Chinos",
    category: "men",
    price: 78,
    image: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Modern slim-fit chinos crafted from stretch cotton. Versatile pants suitable for both casual and smart-casual occasions."
  },
  {
    id: 7,
    name: "Yoga Leggings",
    category: "women",
    price: 55,
    image: "https://images.pexels.com/photos/3775566/pexels-photo-3775566.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "High-performance yoga leggings with moisture-wicking technology. Four-way stretch for maximum comfort during workouts."
  },
  {
    id: 8,
    name: "Kids Graphic Tee",
    category: "kids",
    price: 28,
    image: "https://images.pexels.com/photos/7869209/pexels-photo-7869209.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Fun graphic t-shirt for kids with vibrant prints. Made from soft, breathable cotton for all-day comfort."
  },
  {
    id: 9,
    name: "Leather Biker Jacket",
    category: "men",
    price: 250,
    image: "https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Classic leather biker jacket with premium hardware. Timeless style with asymmetric zipper and quilted shoulders."
  },
  {
    id: 10,
    name: "Knit Cardigan",
    category: "women",
    price: 89,
    image: "https://images.pexels.com/photos/5864245/pexels-photo-5864245.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Cozy knit cardigan perfect for layering. Features button closure and relaxed fit for comfortable everyday wear."
  },
  {
    id: 11,
    name: "Sports Tracksuit",
    category: "kids",
    price: 72,
    image: "https://images.pexels.com/photos/7005635/pexels-photo-7005635.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Complete sports tracksuit for active kids. Includes jacket and pants made from comfortable athletic fabric."
  },
  {
    id: 12,
    name: "Tailored Blazer",
    category: "women",
    price: 165,
    image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600",
    description: "Sophisticated tailored blazer for professional settings. Single-breasted design with notch lapels and structured shoulders."
  }
];

let cart = JSON.parse(localStorage.getItem('urbanwear_cart')) || [];
let currentTheme = localStorage.getItem('urbanwear_theme') || 'blue';
let selectedProduct = null;
let selectedSize = 'M';

function init() {
  applyTheme(currentTheme);
  updateCartCount();
  renderFeaturedProducts();
  renderProducts();
  setupEventListeners();

  setTimeout(() => {
    document.getElementById('loading').classList.add('hidden');
  }, 500);
}

function setupEventListeners() {
  document.getElementById('themeBtn').addEventListener('click', () => {
    document.getElementById('themeDropdown').classList.toggle('show');
  });

  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const theme = e.target.dataset.theme;
      applyTheme(theme);
      document.getElementById('themeDropdown').classList.remove('show');
    });
  });

  document.addEventListener('click', (e) => {
    const themeDropdown = document.getElementById('themeDropdown');
    const themeBtn = document.getElementById('themeBtn');
    if (!themeDropdown.contains(e.target) && !themeBtn.contains(e.target)) {
      themeDropdown.classList.remove('show');
    }
  });

  document.querySelectorAll('[data-page]').forEach(element => {
    element.addEventListener('click', (e) => {
      e.preventDefault();
      const page = element.dataset.page;
      navigateTo(page);
    });
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('navMenu').classList.toggle('show');
  });

  document.getElementById('searchInput').addEventListener('input', (e) => {
    handleSearch(e.target.value);
  });

  document.getElementById('categoryFilter').addEventListener('change', () => {
    renderProducts();
  });

  document.getElementById('priceFilter').addEventListener('change', () => {
    renderProducts();
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your cart is empty');
      return;
    }
    navigateTo('checkout');
  });

  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    handleCheckout();
  });

  document.querySelector('.nav-logo').addEventListener('click', () => {
    navigateTo('home');
  });
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('urbanwear_theme', theme);
}

function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));

  document.getElementById(page).classList.add('active');
  document.querySelector(`[data-page="${page}"].nav-link`)?.classList.add('active');

  if (page === 'cart') {
    renderCart();
  } else if (page === 'checkout') {
    renderCheckout();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.getElementById('navMenu').classList.remove('show');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function renderFeaturedProducts() {
  const featured = products.slice(0, 4);
  const container = document.getElementById('featuredProducts');

  container.innerHTML = featured.map(product => `
    <div class="product-card" onclick="viewProduct(${product.id})">
      <img src="${product.image}" alt="${product.name}" class="product-image" />
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">$${product.price}</div>
        <button class="add-to-cart-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function renderProducts() {
  const category = document.getElementById('categoryFilter').value;
  const priceRange = document.getElementById('priceFilter').value;
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();

  let filtered = products;

  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (priceRange !== 'all') {
    if (priceRange === '0-50') {
      filtered = filtered.filter(p => p.price < 50);
    } else if (priceRange === '50-100') {
      filtered = filtered.filter(p => p.price >= 50 && p.price < 100);
    } else if (priceRange === '100-200') {
      filtered = filtered.filter(p => p.price >= 100 && p.price < 200);
    } else if (priceRange === '200+') {
      filtered = filtered.filter(p => p.price >= 200);
    }
  }

  if (searchTerm) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.category.toLowerCase().includes(searchTerm)
    );
  }

  const container = document.getElementById('productsGrid');

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
        <h3 style="font-size: 24px; margin-bottom: 12px;">No products found</h3>
        <p style="color: var(--text-secondary);">Try adjusting your filters or search term</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(product => `
    <div class="product-card" onclick="viewProduct(${product.id})">
      <img src="${product.image}" alt="${product.name}" class="product-image" />
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">$${product.price}</div>
        <button class="add-to-cart-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function handleSearch(term) {
  renderProducts();
}

function viewProduct(productId) {
  selectedProduct = products.find(p => p.id === productId);
  selectedSize = 'M';

  const container = document.getElementById('productDetail');
  container.innerHTML = `
    <img src="${selectedProduct.image}" alt="${selectedProduct.name}" class="product-detail-image" />
    <div class="product-detail-info">
      <div class="product-detail-category">${selectedProduct.category}</div>
      <h1 class="product-detail-name">${selectedProduct.name}</h1>
      <div class="product-detail-price">$${selectedProduct.price}</div>
      <p class="product-detail-description">${selectedProduct.description}</p>

      <div class="size-selector">
        <h3>Select Size</h3>
        <div class="size-options">
          ${['S', 'M', 'L', 'XL'].map(size => `
            <button class="size-option ${size === 'M' ? 'selected' : ''}"
                    onclick="selectSize('${size}')">
              ${size}
            </button>
          `).join('')}
        </div>
      </div>

      <button class="btn btn-primary btn-block" onclick="addToCartFromDetail()">
        Add to Cart
      </button>
    </div>
  `;

  navigateTo('product-detail');
}

function selectSize(size) {
  selectedSize = size;
  document.querySelectorAll('.size-option').forEach(btn => {
    btn.classList.toggle('selected', btn.textContent.trim() === size);
  });
}

function quickAddToCart(productId) {
  const product = products.find(p => p.id === productId);
  addToCart(product, 'M');
}

function addToCartFromDetail() {
  addToCart(selectedProduct, selectedSize);
}

function addToCart(product, size) {
  const existingItem = cart.find(item =>
    item.id === product.id && item.size === size
  );

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      size: size,
      quantity: 1
    });
  }

  saveCart();
  updateCartCount();
  showToast(`${product.name} added to cart`);
}

function saveCart() {
  localStorage.setItem('urbanwear_cart', JSON.stringify(cart));
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cartCount').textContent = count;
}

function renderCart() {
  const container = document.getElementById('cartItems');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <svg class="empty-cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <h3>Your cart is empty</h3>
        <p>Add some items to get started</p>
        <button class="btn btn-primary" data-page="products" onclick="navigateTo('products')">
          Browse Products
        </button>
      </div>
    `;
    updateCartSummary();
    return;
  }

  container.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-image" />
      <div class="cart-item-info">
        <div>
          <h3 class="cart-item-name">${item.name}</h3>
          <div class="cart-item-category">${item.category}</div>
          <div class="cart-item-size">Size: ${item.size}</div>
        </div>
        <div class="cart-item-actions">
          <div class="quantity-controls">
            <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
            <span class="quantity">${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
          </div>
          <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
          <button class="remove-btn" onclick="removeFromCart(${index})" title="Remove item">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');

  updateCartSummary();
}

function updateQuantity(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  updateCartCount();
  renderCart();
}

function removeFromCart(index) {
  const item = cart[index];
  cart.splice(index, 1);
  saveCart();
  updateCartCount();
  renderCart();
  showToast(`${item.name} removed from cart`);
}

function updateCartSummary() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = cart.length > 0 ? 10 : 0;
  const total = subtotal + shipping;

  document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function renderCheckout() {
  const container = document.getElementById('checkoutItems');

  container.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <img src="${item.image}" alt="${item.name}" class="checkout-item-image" />
      <div class="checkout-item-info">
        <div class="checkout-item-name">${item.name}</div>
        <div class="checkout-item-details">Size: ${item.size} | Qty: ${item.quantity}</div>
      </div>
      <div class="checkout-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 10;
  const total = subtotal + shipping;

  document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

function handleCheckout(e) {
  const form = document.getElementById('checkoutForm');
  const formData = new FormData(form);

  const orderData = {
    customer: {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      address: document.getElementById('address').value,
      city: document.getElementById('city').value,
      zipcode: document.getElementById('zipcode').value,
      country: document.getElementById('country').value
    },
    items: cart,
    subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    shipping: 10,
    total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 10,
    date: new Date().toISOString()
  };

  console.log('Order placed:', orderData);

  cart = [];
  saveCart();
  updateCartCount();

  showToast('Order placed successfully!');

  form.reset();

  setTimeout(() => {
    navigateTo('home');
  }, 1500);
}

window.viewProduct = viewProduct;
window.selectSize = selectSize;
window.quickAddToCart = quickAddToCart;
window.addToCartFromDetail = addToCartFromDetail;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.navigateTo = navigateTo;

document.addEventListener('DOMContentLoaded', init);
