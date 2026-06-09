// UI-ONLY VERSION - No functionality, just visual design
import { Heart, ShoppingCart, Star, Truck, Shield, RefreshCw, Package, Clock } from "lucide-react";

export default function ProductDetailsUI() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-6">
        Home / Shop / Electronics / Product Name
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Product Images */}
        <div>
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-200 mb-4" />
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((img) => (
              <button
                key={img}
                className="aspect-square rounded-lg overflow-hidden border-2 border-gray-900 bg-gray-200"
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Product Name</h1>
          <p className="text-gray-600 mb-4">Brand Name</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">5.0 (100 reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl font-bold">$99.99</span>
            <span className="text-xl text-gray-400 line-through">$149.99</span>
            <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
              -33%
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-700 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          {/* Size Selection */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Select Size</h3>
            <div className="flex gap-2">
              {['S', 'M', 'L', 'XL'].map((size) => (
                <button
                  key={size}
                  className="px-4 py-2 border rounded border-gray-900 bg-gray-900 text-white"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Select Color</h3>
            <div className="flex gap-2">
              {['Black', 'White', 'Blue'].map((color) => (
                <button
                  key={color}
                  className="px-4 py-2 border rounded border-gray-300 hover:border-gray-900"
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Quantity</h3>
            <div className="flex items-center gap-3">
              <button className="w-10 h-10 border rounded hover:bg-gray-100">-</button>
              <span className="w-12 text-center font-medium">1</span>
              <button className="w-10 h-10 border rounded hover:bg-gray-100">+</button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            <button className="flex-1 bg-gray-900 text-white py-3 rounded hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 font-medium">
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            <button className="px-6 py-3 border rounded hover:bg-gray-50 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>

          {/* Features */}
          <div className="border-t pt-6 space-y-4">
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium">Free Shipping</p>
                <p className="text-sm text-gray-600">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium">2 Year Warranty</p>
                <p className="text-sm text-gray-600">Full coverage</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium">30-Day Returns</p>
                <p className="text-sm text-gray-600">No questions asked</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium">Gift Packaging</p>
                <p className="text-sm text-gray-600">Available on request</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-gray-600" />
              <div>
                <p className="font-medium">Quick Delivery</p>
                <p className="text-sm text-gray-600">Within 2-3 business days</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="border-t pt-12 mb-16">
        <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>
        <div className="space-y-6">
          {[1, 2, 3].map((review) => (
            <div key={review} className="border-b pb-6">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full" />
                <div>
                  <p className="font-medium">Customer Name</p>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">Jan 1, 2026</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700">Great product! Highly recommended.</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Products */}
      <div className="border-t pt-12">
        <h2 className="text-2xl font-bold mb-8">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((product) => (
            <div key={product} className="bg-white rounded-lg overflow-hidden border">
              <div className="aspect-square bg-gray-200" />
              <div className="p-4">
                <h3 className="font-medium mb-1">Product Name</h3>
                <p className="text-gray-600 text-sm mb-2">Brand Name</p>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-400">★★★★★</span>
                  <span className="text-sm text-gray-600">(100)</span>
                </div>
                <p className="text-xl font-bold mt-2">$99.99</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
