export default function NotFound() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-6xl font-bold text-orange-600">404</h1>
      <p className="text-xl text-gray-700 mt-4">Oops! Page Not Found</p>

      <p className="text-gray-500 mt-2 mb-6">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <a
        href="/"
        className="px-6 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition"
      >
        Go Back Home
      </a>
    </div>
  );
}
