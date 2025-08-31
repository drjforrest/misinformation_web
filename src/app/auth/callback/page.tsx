export default function AuthCallback() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="bg-white rounded-lg p-8 shadow-md">
          <div className="text-4xl mb-4">✅</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Authentication Callback
          </h1>
          <p className="text-gray-600 mb-6">
            This endpoint is configured for Reddit API authentication. 
            The research platform handles authentication programmatically.
          </p>
          <p className="text-sm text-gray-500">
            If you're seeing this page, the authentication endpoint is working correctly.
          </p>
        </div>
      </div>
    </div>
  )
}