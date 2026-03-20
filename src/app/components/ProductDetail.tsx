import { Product } from "../data/products";
import { ArrowLeft, Check } from "lucide-react";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export function ProductDetail({ product, onBack }: ProductDetailProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 pb-8">
        {/* Product Image */}
        <div className="mt-6 mb-6">
          <div className="w-full h-48 bg-gradient-to-br from-green-100 via-blue-50 to-purple-100 rounded-3xl flex items-center justify-center">
            <div className="text-7xl">💊</div>
          </div>
        </div>

        {/* Product Name & Price */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-xl font-semibold text-green-600">{product.price}</p>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
            Description
          </h2>
          <p className="text-gray-700 leading-relaxed">{product.description}</p>
        </div>

        {/* Properties/Ingredients */}
        <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
            Key Ingredients
          </h2>
          <div className="space-y-2">
            {product.properties.map((property, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-700">{property}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
            How to Use
          </h2>
          <p className="text-gray-700 leading-relaxed">{product.instructions}</p>
        </div>

        {/* Treats Symptoms */}
        <div className="bg-indigo-50 rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-indigo-900 uppercase tracking-wide mb-3">
            Helps With
          </h2>
          <div className="flex flex-wrap gap-2">
            {product.symptoms.slice(0, 6).map((symptom, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-white text-indigo-700 rounded-full text-sm font-medium capitalize"
              >
                {symptom}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
