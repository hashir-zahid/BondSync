import { Suspense } from 'react';
import FriendContent from './FriendContent';

export default function FriendPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-linear-to-br from-blue-100 to-emerald-200 py-12 px-4">
        <div className="max-w-3xl mx-auto animate-pulse">

          <div className="h-12 bg-emerald-200 rounded w-3/4 mx-auto mb-4"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto mb-8"></div>
          
          <div className="sticky top-16 z-40 backdrop-blur-sm border-b border-emerald-200 shadow-sm py-4 px-6 md:px-8 lg:px-12 mb-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="h-4 bg-emerald-200 rounded w-16"></span>
                <span className="h-4 bg-emerald-200 rounded w-12"></span>
              </div>
              <div className="w-full bg-emerald-200 rounded-full h-3">
                <div className="bg-emerald-300 h-3 rounded-full w-0"></div>
              </div>
            </div>
          </div>

          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
              <div className="space-y-3">
                <div className="h-12 bg-gray-100 rounded"></div>
                <div className="h-12 bg-gray-100 rounded"></div>
                <div className="h-12 bg-gray-100 rounded"></div>
              </div>
            </div>
          ))}
          
          <div className="h-14 bg-gray-300 rounded-xl w-full mt-6"></div>
        </div>
      </div>
    }>
      <FriendContent />
    </Suspense>
  );
}