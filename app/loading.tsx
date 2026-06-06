'use client'

export default function Loading() {
  return (
    <div className="flex h-screen bg-[#0a0a0a] overflow-hidden">

      {/* Sidebar skeleton */}
      <div className="w-[200px] bg-[#141414] border-r border-white/5 p-5 flex flex-col gap-3">
        <div className="h-5 w-24 bg-white/5 rounded-lg animate-pulse mb-4" />
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-9 w-full bg-white/5 rounded-lg animate-pulse" />
        ))}
      </div>

      {/* Main content skeleton */}
      <main className="flex-1 p-6 flex flex-col gap-4">

        {/* Hero skeleton */}
        <div className="bg-[#141414] border border-white/5 rounded-xl p-6 flex flex-col gap-3">
          <div className="h-3 w-24 bg-white/5 rounded animate-pulse" />
          <div className="h-6 w-64 bg-white/5 rounded animate-pulse" />
          <div className="h-3 w-48 bg-white/5 rounded animate-pulse" />
          <div className="h-7 w-32 bg-white/5 rounded-full animate-pulse mt-2" />
        </div>

        {/* Bento grid skeleton */}
        <div className="grid grid-cols-3 gap-4">

          {/* Course tiles skeleton */}
          <div className="col-span-2 grid grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-[#141414] border border-white/5 rounded-xl p-5 flex flex-col gap-4"
              >
                <div className="h-9 w-9 bg-white/5 rounded-lg animate-pulse" />
                <div className="h-4 w-3/4 bg-white/5 rounded animate-pulse" />
                <div className="h-1.5 w-full bg-white/5 rounded-full animate-pulse" />
                <div className="h-3 w-16 bg-white/5 rounded animate-pulse" />
              </div>
            ))}
          </div>

          {/* Activity tile skeleton */}
          <div className="bg-[#141414] border border-white/5 rounded-xl p-5 flex flex-col gap-4">
            <div className="h-3 w-16 bg-white/5 rounded animate-pulse" />
            <div className="grid grid-cols-7 gap-1.5">
              {[...Array(49)].map((_, i) => (
                <div
                  key={i}
                  className="aspect-square bg-white/5 rounded-sm animate-pulse"
                />
              ))}
            </div>
            <div className="border-t border-white/5 mt-2" />
            <div className="flex flex-col gap-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-3 w-6 bg-white/5 rounded animate-pulse" />
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full animate-pulse" />
                  <div className="h-3 w-3 bg-white/5 rounded animate-pulse" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}