import products from "./data/products";
import ProductCard from "./components/ProductCard";

export default function App() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-pink-700 mb-6 text-center">
        Girls Fashion Store
      </h1>
    <div className="p-6 flex gap-6 overflow-x-auto">
      {products.map((item, index) => (
        <ProductCard key={index} product={item} />
      ))}
    </div>
    </div>
  );
}
