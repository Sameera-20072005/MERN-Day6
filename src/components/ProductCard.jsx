export default function ProductCard({ product }) {
  return (
    <div className="w-64 bg-white shadow-md rounded-xl p-4 hover:scale-105 transition">
      <div className="w-full h-80 bg-gray-200 rounded-lg overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      <h3 className="mt-3 text-xl font-semibold text-pink-700">
        {product.name}
      </h3>

      <p className="text-gray-700 text-sm mt-1">
        {product.description}
      </p>

      <p className="mt-2 text-lg font-bold text-pink-800">
        ₹ {product.price}
      </p>
    </div>
  );
}
