import { Suspense } from 'react';
import ResultContent from './ResultContent';

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="text-center border border-blue-100 p-8 bg-white rounded-2xl shadow-2xl max-w-md mx-auto my-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
          <div className="h-16 bg-gray-200 rounded w-2/3 mx-auto mb-3"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}