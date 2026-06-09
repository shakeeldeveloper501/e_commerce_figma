// UI-ONLY VERSION - No functionality, just visual design
import { Plus, Trash2, Edit } from "lucide-react";

export default function AdminDashboardUI() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome, Admin</p>
        </div>
        <button className="bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 flex items-center gap-2">
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-semibold">ID</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Image</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Name</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Brand</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Category</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Price</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Stock</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Rating</th>
                <th className="text-left px-6 py-3 text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {[1, 2, 3, 4, 5].map((product) => (
                <tr key={product} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">{product}</td>
                  <td className="px-6 py-4">
                    <div className="w-12 h-12 bg-gray-200 rounded" />
                  </td>
                  <td className="px-6 py-4 font-medium">Product Name {product}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">Brand Name</td>
                  <td className="px-6 py-4 text-sm">Electronics</td>
                  <td className="px-6 py-4 text-sm">$99.99</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">
                      50
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">⭐ 4.5</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
