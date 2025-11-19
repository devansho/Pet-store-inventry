const form = document.getElementById('addProductForm');
const responseMsg = document.getElementById('responseMsg');

form.addEventListener('submit', async e => {
  e.preventDefault();
  const product = {
    name: form.name.value,
    description: form.description.value,
    price: Number(form.price.value),
    stock: Number(form.stock.value),
  };
  const res = await fetch('/api/products', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(product),
  });
  if (res.ok) {
    responseMsg.textContent = 'Product added successfully!';
    form.reset();
  } else {
    responseMsg.textContent = 'Failed to add product.';
  }
});
