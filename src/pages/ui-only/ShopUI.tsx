// UI-ONLY VERSION - No functionality, just visual design
import { SlidersHorizontal } from "lucide-react";

export default function ShopUI() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-600 mb-6">
        <span>Home</span> / <span>Shop</span>
      </nav>

      <div className="flex gap-8">
        {/* Filters - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white border rounded-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Filters</h3>
              <button className="text-sm text-gray-600 hover:text-gray-900">
                Clear All
              </button>
            </div>

            {/* Category */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Category</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="radio" className="mr-2" checked readOnly />
                  All Categories
                </label>
                <label className="flex items-center">
                  <input type="radio" className="mr-2" readOnly />
                  Electronics
                </label>
                <label className="flex items-center">
                  <input type="radio" className="mr-2" readOnly />
                  Clothing
                </label>
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Price Range</h4>
              <input type="range" min="0" max="500" className="w-full" readOnly />
              <div className="flex justify-between text-sm mt-2">
                <span>$0</span>
                <span>$500</span>
              </div>
            </div>

            {/* Rating */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3">Minimum Rating</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="radio" className="mr-2" readOnly />
                  <span className="text-yellow-400">★★★★</span>
                  <span className="text-sm text-gray-600 ml-1">& up</span>
                </label>
                <label className="flex items-center">
                  <input type="radio" className="mr-2" readOnly />
                  <span className="text-yellow-400">★★★</span>
                  <span className="text-sm text-gray-600 ml-1">& up</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold mb-1">All Products</h1>
              <p className="text-gray-600">12 products found</p>
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <button className="lg:hidden flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-50">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </button>
              <select className="flex-1 sm:flex-none px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900">
                <option>Most Popular</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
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

          {/* Pagination */}
          <div className="flex justify-center gap-2">
            <button className="px-4 py-2 border rounded hover:bg-gray-50">
              Previous
            </button>
            <button className="px-4 py-2 border rounded bg-gray-900 text-white">
              1
            </button>
            <button className="px-4 py-2 border rounded hover:bg-gray-50">
              2
            </button>
            <button className="px-4 py-2 border rounded hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
