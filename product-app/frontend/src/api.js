const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';
export async function fetchProducts(params={}){
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${API}/products?${qs}`);
  return res.json();
}
export async function createProduct(body){
  const res = await fetch(`${API}/products`, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
  return res.json();
}
export async function updateProduct(id, body){
  const res = await fetch(`${API}/products/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body) });
  return res.json();
}
export async function deleteProduct(id){
  const res = await fetch(`${API}/products/${id}`, { method:'DELETE' });
  return res.json();
}