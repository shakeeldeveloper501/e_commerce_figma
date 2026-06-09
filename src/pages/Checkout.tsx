import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { CreditCard, Banknote, CheckCircle, Package, Truck, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    sameAsShipping: true,
  });

  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [orderDetails, setOrderDetails] = useState<{
    items: typeof cart;
    subtotal: number;
    shipping: number;
    total: number;
    customerInfo: typeof formData;
    paymentMethod: string;
  } | null>(null);

  // Redirect if cart is empty (but not when showing confirmation)
  useEffect(() => {
    if (cart.length === 0 && !showConfirmation) {
      navigate("/cart");
    }
  }, [cart.length, navigate, showConfirmation]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 50 ? 0 : 9.99;
  const total = subtotal + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate order number and save details BEFORE clearing cart
    const newOrderNumber = Math.floor(100000 + Math.random() * 900000).toString();
    setOrderNumber(newOrderNumber);
    
    // Save order details with current cart state
    setOrderDetails({
      items: [...cart], // Create a copy of cart items
      subtotal,
      shipping,
      total,
      customerInfo: { ...formData }, // Create a copy of form data
      paymentMethod,
    });
    
    // Show confirmation popup
    setShowConfirmation(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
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
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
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
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      State / Province *
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      ZIP / Postal Code *
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Country *
                    </label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    >
                      <option value="">Select Country</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="UK">United Kingdom</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Payment Method</h2>
              <div className="space-y-4">
                <label className="flex items-start gap-3 p-4 border rounded cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="credit-card"
                    checked={paymentMethod === "credit-card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 font-medium mb-2">
                      <CreditCard className="w-5 h-5" />
                      Credit Card
                    </div>
                    {paymentMethod === "credit-card" && (
                      <div className="space-y-3 mt-3">
                        <input
                          type="text"
                          placeholder="Card Number"
                          className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                        />
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                          />
                          <input
                            type="text"
                            placeholder="CVV"
                            className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </label>

                <label className="flex items-center gap-3 p-4 border rounded cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="paypal"
                    checked={paymentMethod === "paypal"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="font-medium">PayPal</div>
                </label>

                <label className="flex items-start gap-3 p-4 border rounded cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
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
                {cart.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="flex gap-3">
                    <div className="w-16 h-16 flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium truncate">{item.name}</h3>
                      <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-bold mb-6">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                className="w-full bg-gray-900 text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Order Confirmation Modal */}
      {showConfirmation && orderDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-green-600 text-white p-6 rounded-t-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-12 h-12" />
                  <div>
                    <h2 className="text-2xl font-bold">Order Confirmed!</h2>
                    <p className="text-green-100 text-sm mt-1">Thank you for your purchase</p>
                  </div>
                </div>
                <button
                  className="text-white hover:text-green-100 transition-colors"
                  onClick={() => {
                    setShowConfirmation(false);
                    clearCart();
                    navigate("/");
                  }}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {/* Order Number */}
              <div className="bg-gray-50 border-2 border-green-200 p-4 rounded-lg text-center">
                <p className="text-sm text-gray-600 mb-1">Order Number</p>
                <p className="text-2xl font-bold text-gray-900">#{orderNumber}</p>
              </div>

              {/* Delivery Info */}
              <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <Truck className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Estimated Delivery</p>
                  <p className="text-sm text-gray-600">
                    {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>

              {/* Order Items */}
              <div className="border rounded-lg p-4">
                <div className="flex items-center gap-2 mb-4">
                  <Package className="w-5 h-5 text-gray-600" />
                  <h3 className="font-bold text-gray-900">Order Items</h3>
                </div>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {orderDetails.items.map((item, index) => (
                    <div key={`${item.id}-${index}`} className="flex gap-3 pb-3 border-b last:border-b-0">
                      <div className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 truncate">{item.name}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <span>Qty: {item.quantity}</span>
                          {item.size && <span>• Size: {item.size}</span>}
                          {item.color && <span>• Color: {item.color}</span>}
                        </div>
                      </div>
                      <div className="text-sm font-bold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Summary */}
                <div className="space-y-2 mt-4 pt-4 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">${orderDetails.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">
                      {orderDetails.shipping === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `$${orderDetails.shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <span className="text-green-600">${orderDetails.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="border rounded-lg p-4">
                <h3 className="font-bold text-gray-900 mb-3">Shipping Address</h3>
                <div className="text-sm text-gray-700 space-y-1">
                  <p className="font-semibold">
                    {orderDetails.customerInfo.firstName} {orderDetails.customerInfo.lastName}
                  </p>
                  <p>{orderDetails.customerInfo.address}</p>
                  <p>
                    {orderDetails.customerInfo.city}, {orderDetails.customerInfo.state} {orderDetails.customerInfo.zipCode}
                  </p>
                  <p>{orderDetails.customerInfo.country}</p>
                  <p className="pt-2">
                    <span className="text-gray-600">Email:</span> {orderDetails.customerInfo.email}
                  </p>
                  <p>
                    <span className="text-gray-600">Phone:</span> {orderDetails.customerInfo.phone}
                  </p>
                </div>
              </div>

              {/* Payment Method */}
              <div className="border rounded-lg p-4">
                <h3 className="font-bold text-gray-900 mb-3">Payment Method</h3>
                <div className="flex items-center gap-2 text-sm">
                  {orderDetails.paymentMethod === "credit-card" && (
                    <>
                      <CreditCard className="w-5 h-5 text-gray-600" />
                      <span>Credit Card</span>
                    </>
                  )}
                  {orderDetails.paymentMethod === "paypal" && (
                    <>
                      <CreditCard className="w-5 h-5 text-gray-600" />
                      <span>PayPal</span>
                    </>
                  )}
                  {orderDetails.paymentMethod === "cod" && (
                    <>
                      <Banknote className="w-5 h-5 text-gray-600" />
                      <span>Cash on Delivery</span>
                    </>
                  )}
                </div>
              </div>

              {/* Confirmation Email Notice */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-gray-700">
                  📧 A confirmation email has been sent to{" "}
                  <span className="font-semibold">{orderDetails.customerInfo.email}</span>
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 p-6 rounded-b-lg">
              <button
                className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
                onClick={() => {
                  setShowConfirmation(false);
                  clearCart();
                  navigate("/");
                }}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}