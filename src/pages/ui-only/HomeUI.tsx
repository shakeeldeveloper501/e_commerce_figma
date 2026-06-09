// UI-ONLY VERSION - No functionality, just visual design
export default function HomeUI() {
  return (
    <div className="min-h-screen">
      {/* Hero Slider */}
      <section className="relative h-[500px] overflow-hidden bg-gray-200">
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl text-white">
              <h1 className="text-5xl font-bold mb-4">Summer Collection 2026</h1>
              <p className="text-xl mb-8">Up to 50% off on selected items</p>
              <button className="inline-block bg-white text-gray-900 px-8 py-3 rounded hover:bg-gray-100 transition-colors font-medium">
                Shop Now
              </button>
            </div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          <button className="w-3 h-3 rounded-full bg-white" />
          <button className="w-3 h-3 rounded-full bg-white/50" />
          <button className="w-3 h-3 rounded-full bg-white/50" />
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {['Electronics', 'Clothing', 'Home', 'Sports', 'Books', 'Toys'].map((category) => (
            <div key={category} className="group">
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-200 mb-2" />
              <h3 className="text-center font-medium">{category}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Best Sellers</h2>
            <span className="text-gray-900 font-medium flex items-center gap-1">
              View All →
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="bg-white rounded-lg overflow-hidden border">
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
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">New Arrivals</h2>
          <span className="text-gray-900 font-medium flex items-center gap-1">
            View All →
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-white rounded-lg overflow-hidden border">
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
      </section>
    </div>
  );
}
