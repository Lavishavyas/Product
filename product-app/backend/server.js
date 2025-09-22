const express = require('express');
const cors = require('cors');
const path = require('path');
const { products, resetData, getProductsArray } = require('./data');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/static', express.static(path.join(__dirname, 'static')));

function queryProducts({ page = 1, limit = 8, sortBy, sortDir = 'asc', brand, category, priceMin, priceMax }) {
  let result = getProductsArray();

  if (brand) {
    const brands = brand.split(',').map(s => s.trim().toLowerCase());
    result = result.filter(p => brands.includes(p.brand.toLowerCase()));
  }
  if (category) {
    const cats = category.split(',').map(s => s.trim().toLowerCase());
    result = result.filter(p => cats.includes(p.category.toLowerCase()));
  }
  if (priceMin != null && priceMin !== '') result = result.filter(p => p.price >= Number(priceMin));
  if (priceMax != null && priceMax !== '') result = result.filter(p => p.price <= Number(priceMax));

  if (sortBy) {
    result.sort((a,b) => {
      let A = a[sortBy];
      let B = b[sortBy];
      if (typeof A === 'string') A = A.toLowerCase();
      if (typeof B === 'string') B = B.toLowerCase();
      if (A < B) return sortDir === 'asc' ? -1 : 1;
      if (A > B) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  const total = result.length;
  const start = (Number(page)-1)*Number(limit);
  const paged = result.slice(start, start + Number(limit));
  return { total, page: Number(page), limit: Number(limit), data: paged };
}

// GET /products
app.get('/products', (req,res)=>{
  const q = req.query;
  const response = queryProducts(q);
  res.json(response);
});

// CRUD
app.post('/products', (req,res)=>{
  const body = req.body;
  const id = Date.now().toString();
  const product = {
    id,
    name: body.name || 'Untitled',
    brand: body.brand || 'Unknown',
    category: body.category || 'General',
    price: Number(body.price || 0),
    image: '/static/product-placeholder.svg'
  };
  getProductsArray().unshift(product);
  res.status(201).json(product);
});

app.put('/products/:id', (req,res)=>{
  const id = req.params.id;
  const arr = getProductsArray();
  const idx = arr.findIndex(p => p.id === id);
  if(idx===-1) return res.status(404).json({message:'Not found'});
  const updated = Object.assign(arr[idx], req.body);
  res.json(updated);
});

app.delete('/products/:id', (req,res)=>{
  const id = req.params.id;
  const arr = getProductsArray();
  const idx = arr.findIndex(p => p.id === id);
  if(idx===-1) return res.status(404).json({message:'Not found'});
  const removed = arr.splice(idx,1)[0];
  res.json(removed);
});

app.post('/reset',(req,res)=>{
  resetData();
  res.json({ok:true});
});

const port = process.env.PORT || 4000;
app.listen(port,()=>console.log('API running on', port));
