// UI-ONLY VERSION - No functionality, just visual design
import { Minus, Plus, Trash2, Bookmark } from "lucide-react";

export default function CartUI() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white border rounded-lg">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="flex gap-4 p-4 border-b last:border-b-0"
              >
                <div className="w-24 h-24 flex-shrink-0 bg-gray-200 rounded" />
                <div className="flex-1">
                  <h3 className="font-medium mb-1">Product Name</h3>
                  <p className="text-sm text-gray-600">Size: M</p>
                  <p className="text-sm text-gray-600">Color: Black</p>
                  <p className="text-lg font-bold mt-2">$99.99</p>
                  <button className="text-sm text-blue-600 hover:text-blue-800 mt-2 flex items-center gap-1">
                    <Bookmark className="w-4 h-4" />
                    Save for Later
                  </button>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <button className="text-red-500 hover:text-red-700">
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-2 border rounded">
                    <button className="px-3 py-1 hover:bg-gray-100">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-3 py-1 min-w-[3rem] text-center">1</span>
                    <button className="px-3 py-1 hover:bg-gray-100">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border rounded-lg p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

            {/* Coupon */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                Coupon Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code"
                  className="flex-1 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  readOnly
                />
                <button className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800">
                  Apply
                </button>
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-3 mb-6 pb-6 border-b">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">$199.98</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">Free</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-bold mb-6">
              <span>Total</span>
              <span>$199.98</span>
            </div>

            <button className="block w-full bg-gray-900 text-white text-center py-3 rounded hover:bg-gray-800 transition-colors font-medium mb-3">
              Proceed to Checkout
            </button>
            <button className="block w-full text-center py-3 border rounded hover:bg-gray-50 transition-colors">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
