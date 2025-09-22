// frontend/src/components/Filters.jsx
export default function Filters({ filters, setFilters }) {
  return (
    <div className="flex flex-wrap gap-4 p-4 bg-gray-50 border-b border-gray-200">
      <input
        type="text"
        placeholder="Search by brand..."
        value={filters.brand || ""}
        onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
        className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      <select
        value={filters.category || ""}
        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        <option value="">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
        <option value="furniture">Furniture</option>
      </select>
      <select
        value={filters.sortBy || ""}
        onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
        className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        <option value="">Sort By</option>
        <option value="brand">Brand</option>
        <option value="price">Price</option>
      </select>
    </div>
  );
}
