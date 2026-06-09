// UI-ONLY VERSION - No functionality, just visual design
import { Heart } from "lucide-react";

export default function WishlistUI() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      <p className="text-gray-600 mb-6">4 items in your wishlist</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((product) => (
          <div key={product} className="bg-white rounded-lg overflow-hidden border">
            <div className="relative">
              <div className="aspect-square bg-gray-200" />
              <button className="absolute top-2 right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:bg-gray-50">
                <Heart className="w-5 h-5 fill-red-500 text-red-500" />
              </button>
            </div>
            <div className="p-4">
              <h3 className="font-medium mb-1">Product Name</h3>
              <p className="text-gray-600 text-sm mb-2">Brand Name</p>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-sm text-gray-600">(100)</span>
              </div>
              <p className="text-xl font-bold mb-3">$99.99</p>
              <button className="w-full bg-gray-900 text-white py-2 rounded hover:bg-gray-800 transition-colors text-sm">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
