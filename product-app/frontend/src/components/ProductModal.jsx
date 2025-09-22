import React, { useState, useEffect } from 'react';

export default function ProductModal({ mode='add', data=null, onClose, onSave }){
  const [form, setForm] = useState({ name:'', brand:'', category:'', price:0, id: undefined });
  useEffect(()=>{ if (data) setForm({...data}); else setForm({ name:'', brand:'', category:'', price:0 }); }, [data]);

  function submit(e){
    e.preventDefault();
    if (mode === 'add') onSave(form);
    else onSave(form.id, form);
  }
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" onClick={e=>e.stopPropagation()} onSubmit={submit}>
        <h3>{mode==='add' ? 'Add Product' : 'Update Product'}</h3>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        <input placeholder="Brand" value={form.brand} onChange={e=>setForm({...form, brand:e.target.value})} required />
        <input placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} />
        <input placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form, price: Number(e.target.value)})} />
        <div className="modal-actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn">Save</button>
        </div>
      </form>
    </div>
  );
}