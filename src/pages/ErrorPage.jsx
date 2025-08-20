const ErrorPage = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center p-8">
      <h1 className="text-4xl font-bold text-red-600 mb-2">Oops! Page not found</h1>
      <p className="text-gray-600 text-lg">The page you're looking for doesn't exist or an error occurred.</p>
    </div>
  );
};

export default ErrorPage;