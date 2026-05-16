export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse bg-white rounded-3xl shadow-lg overflow-hidden">

      <div className="h-64 bg-gray-300"></div>

      <div className="p-5">

        <div className="h-4 w-24 bg-gray-300 rounded mb-4"></div>

        <div className="h-6 bg-gray-300 rounded mb-4"></div>

        <div className="h-6 w-3/4 bg-gray-300 rounded mb-6"></div>

        <div className="h-12 bg-gray-300 rounded-xl"></div>

      </div>
    </div>
  );
}