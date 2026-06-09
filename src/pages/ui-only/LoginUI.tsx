// UI-ONLY VERSION - No functionality, just visual design
export default function LoginUI() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto bg-white border rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

        {/* Demo Credentials */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm">
          <p className="font-semibold mb-2">Demo Credentials:</p>
          <div className="space-y-1">
            <p><strong>Admin:</strong> admin@shophub.com / admin123</p>
            <p><strong>Client:</strong> client@example.com / client123</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input
              type="email"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
              readOnly
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
              readOnly
            />
          </div>

          <button className="w-full bg-gray-900 text-white py-3 rounded hover:bg-gray-800 transition-colors font-medium">
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
