export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center">
      <div className="text-center">
        {/* Loading Spinner */}
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 border-4 border-gray-200 dark:border-slate-700 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-teal-500 rounded-full animate-spin"></div>
          <div className="absolute inset-2 border-4 border-transparent border-t-blue-500 rounded-full animate-spin animation-delay-150"></div>
        </div>

        {/* Loading Text */}
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Loading CS Academy
        </h2>
        <p className="text-gray-700 dark:text-gray-400">
          Preparing your learning experience...
        </p>

        {/* Loading Dots */}
        <div className="flex justify-center space-x-1 mt-4">
          <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></div>
          <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse animation-delay-200"></div>
          <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse animation-delay-400"></div>
        </div>
      </div>
    </div>
  );
}
