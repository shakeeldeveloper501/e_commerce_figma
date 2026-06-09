// UI-ONLY VERSION - No functionality, just visual design
import { CreditCard, Banknote } from "lucide-react";

export default function CheckoutUI() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-8">
          {/* Contact Information */}
          <div className="bg-white border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  readOnly
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone *
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  readOnly
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Street Address *
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  readOnly
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    State / Province *
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    ZIP / Postal Code *
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Country *
                  </label>
                  <select className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900">
                    <option>United States</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
            <div className="space-y-4">
              <label className="flex items-start gap-3 p-4 border rounded cursor-pointer bg-gray-50">
                <input
                  type="radio"
                  name="payment"
                  checked
                  readOnly
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-medium mb-2">
                    <CreditCard className="w-5 h-5" />
                    Credit Card
                  </div>
                  <div className="space-y-3 mt-3">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                      readOnly
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                        readOnly
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                        readOnly
                      />
                    </div>
                  </div>
                </div>
              </label>

              <label className="flex items-center gap-3 p-4 border rounded cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="payment"
                  readOnly
                />
                <div className="font-medium">PayPal</div>
              </label>

              <label className="flex items-start gap-3 p-4 border rounded cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="payment"
                  readOnly
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-medium">
                    <Banknote className="w-5 h-5" />
                    Cash on Delivery
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white border rounded-lg p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

            {/* Products */}
            <div className="space-y-4 mb-6 pb-6 border-b max-h-64 overflow-y-auto">
              {[1, 2].map((item) => (
                <div key={item} className="flex gap-3">
                  <div className="w-16 h-16 flex-shrink-0 bg-gray-200 rounded" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate">Product Name</h3>
                    <p className="text-sm text-gray-600">Qty: 1</p>
                    <p className="text-sm font-bold">$99.99</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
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

            <button className="w-full bg-gray-900 text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
