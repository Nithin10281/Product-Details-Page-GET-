const API_URL = 'https://fakestoreapi.com/products';

async function loadProducts() {
    const container = document.getElementById('products');
    container.innerHTML = '<div class="loading">Loading products...</div>';
    
    try {
        const response = await fetch(API_URL);
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        container.innerHTML = '<div class="error">Failed to load products</div>';
    }
}

function displayProducts(products) {
    const container = document.getElementById('products');
    let html = '';
    
    products.forEach(product => {
        html += `
            <div class="card">
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title.substring(0, 50)}...</h3>
                <p>${product.description.substring(0, 100)}...</p>
                <div class="price">$${product.price}</div>
                <div class="rating">Rating: ${product.rating.rate} ⭐</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Load products on page load
loadProducts();