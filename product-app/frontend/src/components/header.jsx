// frontend/src/components/Header.jsx
export default function Header({ onAdd }) {
  return (
    <header className="w-full py-6 px-8 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md flex justify-between items-center">
      <h1 className="text-2xl font-bold text-white tracking-wide">
        Product Store
      </h1>
      <button
        onClick={onAdd}
        className="bg-white text-indigo-600 font-semibold px-4 py-2 rounded-xl shadow hover:bg-gray-100 transition-colors"
      >
        + Add Product
      </button>
    </header>
  );
}
