import Link from "next/link";
import { Product } from "@/types/product";

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">
      
      <div className="bg-gray-100 p-6">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-64 object-contain"
        />
      </div>

      <div className="p-5">
        
        <span className="bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
          {product.category}
        </span>

        <h2 className="text-xl font-bold mt-4 line-clamp-2">
          {product.title}
        </h2>

        <p className="text-3xl font-bold text-green-600 mt-4">
          ${product.price}
        </p>

        <Link
          href={`/products/${product.id}`}
          className="block text-center bg-black text-white py-3 rounded-xl mt-5 hover:bg-gray-800 transition"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}