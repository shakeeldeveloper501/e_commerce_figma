// UI-ONLY VERSION - No functionality, just visual design
export default function SearchUI() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Search Results</h1>
        <p className="text-gray-600">
          8 results for "laptop"
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((product) => (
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
  );
}
