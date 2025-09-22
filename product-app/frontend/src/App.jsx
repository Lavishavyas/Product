import React, { useEffect, useState } from 'react';
import { fetchProducts, createProduct, updateProduct, deleteProduct } from './api';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import Pagination from './components/Pagination';

export default function App(){
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [modal, setModal] = useState({ open:false, mode:'add', data:null });

  async function load(){
    const params = { page, limit, ...filters };
    if (sortBy) { params.sortBy = sortBy; params.sortDir = sortDir; }
    const res = await fetchProducts(params);
    setProducts(res.data || []);
    setTotal(res.total || 0);
  }
  useEffect(()=>{ load(); }, [page, limit, filters, sortBy, sortDir]);

  async function handleAdd(payload){
    await createProduct(payload);
    setModal({ open:false });
    setPage(1);
    load();
  }
  async function handleUpdate(id, payload){
    await updateProduct(id, payload);
    setModal({ open:false });
    load();
  }
  async function handleDelete(id){
    if (!window.confirm('Delete product?')) return;
    await deleteProduct(id);
    load();
  }

  // quick helper to extract distinct brands/categories
  const brands = Array.from(new Set(products.map(p=>p.brand))).filter(Boolean);
  const categories = Array.from(new Set(products.map(p=>p.category))).filter(Boolean);

  return (
    <div className="app">
      <header className="topbar">
        <h1>Products</h1>
        <div className="controls">
          <select onChange={e=>{ const v=e.target.value; if(!v){ setSortBy(null); } else { setSortBy(v); }}}>
            <option value="">Sort</option>
            <option value="brand">Brand</option>
            <option value="price">Price</option>
          </select>
          <select onChange={e=>setSortDir(e.target.value)}>
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
          <button className="btn" onClick={()=>setModal({ open:true, mode:'add' })}>Add Product</button>
        </div>
      </header>

      <section className="filters">
        <input placeholder="Filter by brand (comma separated)" onBlur={e=>setFilters(prev=>({...prev, brand: e.target.value || undefined}))} />
        <input placeholder="Filter by category (comma separated)" onBlur={e=>setFilters(prev=>({...prev, category: e.target.value || undefined}))} />
        <input placeholder="Min price" type="number" onBlur={e=>setFilters(prev=>({...prev, priceMin: e.target.value || undefined}))} />
        <input placeholder="Max price" type="number" onBlur={e=>setFilters(prev=>({...prev, priceMax: e.target.value || undefined}))} />
      </section>

      <main>
        <div className="grid">
          {products.map(p => (
            <ProductCard key={p.id} product={p} onEdit={()=>setModal({ open:true, mode:'edit', data:p })} onDelete={()=>handleDelete(p.id)} />
          ))}
        </div>

        <Pagination total={total} page={page} limit={limit} onPage={p=>setPage(p)} onLimit={l=>{ setLimit(l); setPage(1); }} />
      </main>

      {modal.open && (
        <ProductModal mode={modal.mode} data={modal.data} onClose={()=>setModal({ open:false })} onSave={modal.mode==='add' ? handleAdd : handleUpdate} />
      )}
    </div>
  );
}