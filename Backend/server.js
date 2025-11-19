const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('public')); // serve frontend files

let products = [
  { id: 1, name: 'Dog Food', description: 'High quality dog food', price: 20, stock: 100 },
  { id: 2, name: 'Cat Food', description: 'Nutritious cat food', price: 15, stock: 80 }
];

// Get products API
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Add product API (Admin)
app.post('/api/products', (req, res) => {
  const { name, description, price, stock } = req.body;
  const newProduct = { id: products.length + 1, name, description, price, stock };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Serve index.html on root '/'
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
