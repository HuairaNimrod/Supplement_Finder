import { Product } from "../data/products";
import { ChevronRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow text-left"
    >
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-green-50 to-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <div className="text-2xl">💊</div>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
          <p className="text-sm text-gray-500 line-clamp-1">
            {product.properties[0]}
          </p>
          <p className="text-sm font-medium text-green-600 mt-1">
            {product.price}
          </p>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
      </div>
    </button>
  );
}
