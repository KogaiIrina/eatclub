'use client';

export default function Loading() {
  return (
    <div className="min-h-screen pb-20 pt-4 md:pt-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="h-6 w-48 bg-gray-200 rounded animate-pulse mb-6" />
        <div className="h-4 w-64 bg-gray-200 rounded animate-pulse mb-6 md:mb-8" />

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div>
            <div className="h-12 w-3/4 bg-gray-200 rounded animate-pulse mb-6" />
            <div className="h-6 w-full bg-gray-200 rounded animate-pulse mb-6" />
            <div className="h-6 w-1/2 bg-gray-200 rounded animate-pulse mb-6" />
          </div>

          <div className="space-y-6">
            <div className="aspect-[16/9] md:aspect-[4/3] w-full bg-gray-200 rounded-3xl animate-pulse" />
            <div className="space-y-3">
              <div className="h-24 bg-gray-200 rounded-xl animate-pulse" />
              <div className="h-24 bg-gray-200 rounded-xl animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
