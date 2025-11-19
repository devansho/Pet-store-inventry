async function fetchProducts() {
  const res = await fetch('/api/products');
  const products = await res.json();
  const productsContainer = document.getElementById('products');
  productsContainer.innerHTML = '';
  products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.classList.add('product');
    productDiv.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p>Price: $${product.price}</p>
      <p>Stock: ${product.stock}</p>
      <button ${product.stock === 0 ? 'disabled' : ''}>Buy</button>
    `;
    productsContainer.appendChild(productDiv);
  });
}

fetchProducts();
