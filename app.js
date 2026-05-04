const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// In-memory product storage
const products = {};
let nextId = 1;

// Create product
app.post('/products', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || typeof price !== 'number') {
    return res.status(400).json({ error: 'Product name and numeric price are required.' });
  }

  const id = String(nextId++);
  const product = { id, name, price, description: description || '' };
  products[id] = product;

  res.status(201).json(product);
});

// Get all products
app.get('/products', (req, res) => {
  const allProducts = Object.values(products);
  res.json(allProducts);
});

// Get product by id
app.get('/products/:id', (req, res) => {
  const product = products[req.params.id];
  if (!product) {
    return res.status(404).json({ error: 'Product not found.' });
  }
  res.json(product);
});

// Update product
app.put('/products/:id', (req, res) => {
  const product = products[req.params.id];
  if (!product) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const { name, price, description } = req.body;
  if (name !== undefined) product.name = name;
  if (price !== undefined) {
    if (typeof price !== 'number') {
      return res.status(400).json({ error: 'Price must be a number.' });
    }
    product.price = price;
  }
  if (description !== undefined) product.description = description;

  res.json(product);
});

// Delete product
app.delete('/products/:id', (req, res) => {
  const product = products[req.params.id];
  if (!product) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  delete products[req.params.id];
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Product CRUD API listening on http://localhost:${port}`);
});
