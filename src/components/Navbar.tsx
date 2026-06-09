import { Link, useNavigate, useLocation } from "react-router";
import { ShoppingCart, Heart, User, Search, Menu, X, LogOut, Settings } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { categories } from "../data/products";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cart, wishlist } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show navbar on login/register pages
  if (!user) {
    return null;
  }

  // Check if we're on a product-related page
  const isProductPage = location.pathname.includes('/shop') || location.pathname.includes('/product/');
  const isHomePage = location.pathname === '/';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      {/* Role Badge */}
      <div className={`${isAdmin ? 'bg-red-600' : 'bg-blue-600'} text-white text-center py-2 text-sm font-medium`}>
        {isAdmin ? '🔑 ADMIN PANEL - ' + user.name : '👤 CLIENT - ' + user.name}
      </div>
      
      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold">
            ShopHub
          </Link>

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* Tabs - Home & Products - Centered */}
          <div className="hidden md:flex gap-1 border rounded-lg p-1">
            <Link
              to="/"
              className={`px-6 py-2 rounded transition-colors ${
                isHomePage
                  ? 'bg-gray-900 text-white'
                  : 'hover:bg-gray-100'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`px-6 py-2 rounded transition-colors ${
                isProductPage
                  ? 'bg-gray-900 text-white'
                  : 'hover:bg-gray-100'
              }`}
            >
              Products
            </Link>
          </div>

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            {isAdmin && (
              <Link
                to="/admin"
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                <Settings className="w-4 h-4" />
                Admin
              </Link>
            )}
            <Link to="/wishlist" className="relative hidden md:block">
              <Heart className="w-6 h-6" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative">
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
            {user ? (
              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="hidden md:flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-100"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            ) : (
              <Link to="/login" className="hidden md:block">
                <User className="w-6 h-6" />
              </Link>
            )}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar and Categories Navigation - Only on non-home pages */}
      {!isHomePage && (
        <nav className="border-t">
          <div className="container mx-auto px-4 py-4">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative max-w-xl">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg pr-10 focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2">
                  <Search className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </form>

            {/* Categories - Desktop */}
            <ul className="hidden md:flex items-center gap-8 overflow-x-auto">
              <li>
                <Link to="/shop" className="hover:text-gray-600">
                  All Products
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.name}>
                  <Link
                    to={`/shop?category=${cat.name}`}
                    className="whitespace-nowrap hover:text-gray-600"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="container mx-auto px-4 py-4">
            <ul className="space-y-3">
              {isAdmin && (
                <li>
                  <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block py-2 font-semibold text-red-600">
                    Admin Dashboard
                  </Link>
                </li>
              )}
              <li>
                <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="block py-2">
                  All Products
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.name}>
                  <Link
                    to={`/shop?category=${cat.name}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="block py-2"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="border-t pt-3">
                <Link to="/wishlist" onClick={() => setIsMenuOpen(false)} className="block py-2">
                  Wishlist ({wishlist.length})
                </Link>
              </li>
              {user ? (
                <li>
                  <button
                    onClick={() => {
                      logout();
                      navigate("/login");
                      setIsMenuOpen(false);
                    }}
                    className="block py-2 text-left w-full"
                  >
                    Logout
                  </button>
                </li>
              ) : (
                <li>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block py-2">
                    My Account
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}