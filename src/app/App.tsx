import { useState } from "react";
import { Search, X } from "lucide-react";
import { products, Product } from "./data/products";
import { ProductCard } from "./components/ProductCard";
import { ProductDetail } from "./components/ProductDetail";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter products based on search query
  const filteredProducts = searchQuery.trim()
    ? products.filter((product) =>
        product.symptoms.some((symptom) =>
          symptom.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : products;

  // If a product is selected, show detail view
  if (selectedProduct) {
    return (
      <ProductDetail
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
      />
    );
  }

  // Main search view
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-300 text-white">
        <div className="max-w-md mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold mb-2">
              <span className="inline-flex items-center gap-2">
                <svg data-name="Livello 2" xmlns="http://www.w3.org/2000/svg" viewBox="250 -20 40 200" className="w-6 h-6"><defs></defs>
                  <path d="M430.35,263.83c-23.52-11.65-82.79-39.84-82.6-55-.45,36,3,62.5,35,78s38.59,17.52,66.63,45.31C449.37,332.2,453.86,275.47,430.35,263.83Zm-19.1,13.87c-26.42-9.34-35.08-26.59-35.08-26.59.62,1,24.49,15.64,39.16,19.84,29.17,8.33,29.17,42.25,29.17,42.25C432.5,283.11,415.89,279.34,411.25,277.7Z" 
                  fill="#135127" transform="translate(-168.94 -183.78)"/>
                  <path d="M455.77,271.32c22.07-19.5,27.07-20.7,51.55-30.91s28.18-29.83,29.37-56.63c-.5,11.28-45.84,29.75-63.85,37.43S455.77,271.32,455.77,271.32Zm4.43-13.94s1.45-25.26,23.52-30.23c11.11-2.5,29.51-12.39,30-13.11,0,0-7.18,12.48-27.25,18.31C483,233.37,470.42,235.48,460.2,257.38Z" 
                  fill="#00542a"  transform="translate(-168.94 -183.78)"/>
                </svg> 
              </span> Phyto Italia Finder 
            </h1>
            <p className="text-[#003f61] text-sm">
              Find the right supplement for your symptoms
            </p>
            <div className="relative mt-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search symptoms (e.g., headache)"
                className="w-full pl-12 pr-12 py-4 rounded-2xl shadow-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
        </div>
      </div>

      {/* Search Bar */}
      

      {/* Results */}
      <div className="max-w-md mx-auto px-4 py-6">
        {searchQuery && (
          <p className="text-sm text-gray-600 mb-4">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
          </p>
        )}

        <div className="space-y-3">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelectedProduct(product)}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-gray-600 font-medium mb-1">No products found</p>
              <p className="text-sm text-gray-500">
                Try searching for different symptoms
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Suggestions */}
      {!searchQuery && (
        <div className="max-w-md mx-auto px-4 pb-8">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">
            Common Symptoms
          </h2>
          <div className="flex flex-wrap gap-2">
            {["allergy", "bones", "digestive system", "joints"].map(
              (symptom) => (
                <button
                  key={symptom}
                  onClick={() => setSearchQuery(symptom)}
                  className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
                >
                  {symptom}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
