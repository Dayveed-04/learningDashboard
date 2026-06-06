'use client'

import { useEffect } from 'react'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex h-screen bg-[#0a0a0a] items-center justify-center">
      <div className="bg-[#141414] border border-white/5 rounded-xl p-8 max-w-md w-full flex flex-col gap-4">
        
        {/* Icon */}
        <div className="w-10 h-10 bg-red-950/40 border border-red-900/30 rounded-lg flex items-center justify-center">
          <span className="text-red-400 text-lg">⚠</span>
        </div>

        {/* Title */}
        <h2 className="text-white font-medium text-lg">
          Something went wrong
        </h2>

        {/* Message */}
        <p className="text-gray-500 text-sm leading-relaxed">
          We couldn't connect to the database. Please check your connection and try again.
        </p>

        {/* Error details */}
        <div className="bg-black/30 rounded-lg px-4 py-3">
          <p className="text-red-400 text-xs font-mono">
            {error.message}
          </p>
        </div>

        {/* Retry button */}
        <button
          onClick={reset}
          className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors duration-200 w-full"
        >
          Try again
        </button>

      </div>
    </div>
  )
}