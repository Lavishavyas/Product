let products = [
  { id: '1', name: 'iPhone 14', brand: 'Apple', category: 'Electronics', price: 79900, image: '/static/product-placeholder.svg' },
  { id: '2', name: 'Galaxy S23', brand: 'Samsung', category: 'Electronics', price: 69900, image: '/static/product-placeholder.svg' },
  { id: '3', name: 'MacBook Pro', brand: 'Apple', category: 'Electronics', price: 199900, image: '/static/product-placeholder.svg' },
  { id: '4', name: 'T-Shirt', brand: 'Nike', category: 'Clothing', price: 1500, image: '/static/product-placeholder.svg' },
  { id: '5', name: 'Sofa', brand: 'HomeTown', category: 'Furniture', price: 45000, image: '/static/product-placeholder.svg' }
];

const originalProducts = [...products];

function getProductsArray() {
  return products;
}

function resetData() {
  products = [...originalProducts];
}

module.exports = { products, getProductsArray, resetData };
