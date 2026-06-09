import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-9xl font-bold text-gray-200 mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-block bg-gray-900 text-white px-8 py-3 rounded hover:bg-gray-800 transition-colors font-medium"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
