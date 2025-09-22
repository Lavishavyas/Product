// frontend/src/components/ProductCard.jsx
import { useState } from "react";
import { Edit, Trash2 } from "lucide-react";

export default function ProductCard({ product, onEdit, onDelete }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className="relative bg-white shadow-md rounded-2xl p-4 border border-gray-200 hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-xl mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.brand}</p>
      <p className="text-base font-bold text-blue-600 mt-2">₹{product.price}</p>

      {hover && (
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => onEdit(product)}
            className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={() => onDelete(product.id)}
            className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
