export default function RestaurantListSkeleton() {
  return (
    <>
      <div className="bg-[var(--color-background-warm)]">
        <div className="px-4 py-8 md:py-16 md:text-left max-w-7xl mx-auto">
          <div className="h-16 md:h-24 w-3/4 bg-gray-200 rounded-lg animate-pulse mb-6" />
          <div className="h-6 md:h-8 w-full max-w-2xl bg-gray-200 rounded-lg animate-pulse" />
        </div>
      </div>

      <div className="bg-[var(--color-background-warm)] pb-4">
        <div className="px-4 py-3 md:px-0 max-w-7xl mx-auto flex items-center justify-between">
          <div className="h-12 w-[200px] md:w-[400px] bg-gray-200 rounded-xl animate-pulse" />
          <div className="h-10 w-24 bg-gray-200 rounded-lg animate-pulse" />
        </div>
      </div>

      <main className="p-4 bg-transparent min-h-[calc(100vh-140px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <div className="aspect-[16/9] w-full bg-gray-200 animate-pulse" />

              <div className="p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-6 w-6 bg-gray-200 rounded-full animate-pulse" />
                </div>
                <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
                <div className="h-3 w-1/3 bg-gray-200 rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
