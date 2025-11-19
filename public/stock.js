async function fetchStock() {
  const res = await fetch('/api/products');
  const products = await res.json();
  const stockList = document.getElementById('stockList');
  stockList.innerHTML = '';
  products.forEach(product => {
    const productDiv = document.createElement('div');
    productDiv.classList.add('stock-item');
    productDiv.innerHTML = `
      <h3>${product.name}</h3>
      <p>Stock: <span class="${product.stock < 10 ? 'low-stock' : ''}">${product.stock}</span></p>
    `;
    stockList.appendChild(productDiv);
  });
}

fetchStock();
