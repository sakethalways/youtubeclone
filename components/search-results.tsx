"use client"

import { useEffect, useState } from "react"
import VideoCard from "./video-card"
import { Loader, Sparkles, ArrowLeft } from "lucide-react"

interface SearchResultsProps {
  searchQuery: string
  onSelectVideo: (video: any) => void
  onBack?: () => void
}

export default function SearchResults({ searchQuery, onSelectVideo, onBack }: SearchResultsProps) {
  const [videos, setVideos] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!searchQuery.trim()) {
      setVideos([])
      return
    }

    const fetchVideos = async () => {
      setLoading(true)
      setError("")
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          throw new Error(errorData.error || "Failed to fetch videos")
        }

        const data = await response.json()
        setVideos(data.items || [])
      } catch (err: any) {
        console.error("[v0] Fetch error:", err)
        setError(err.message || "Failed to fetch videos. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [searchQuery])

  if (!searchQuery.trim()) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-6 px-4">
          <div className="space-y-3">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-gradient-to-br from-red-600/20 to-red-700/20 dark:from-red-600/10 dark:to-red-700/10 rounded-full">
                <Sparkles className="w-12 h-12 text-red-600 dark:text-red-500" />
              </div>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
              Welcome to VidStream
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Your destination for discovering and streaming amazing videos. Search for anything and start exploring!
            </p>
          </div>

          {/* Features Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mt-8 pt-8 border-t border-gray-200 dark:border-slate-700">
            <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700/50 transition-colors">
              <div className="text-2xl mb-2">🔍</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Search</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Find any video instantly</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700/50 transition-colors">
              <div className="text-2xl mb-2">▶️</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Stream</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Watch without interruptions</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700/50 transition-colors">
              <div className="text-2xl mb-2">⭐</div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Discover</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400">Get recommendations</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 flex justify-center">
        <Loader className="w-8 h-8 text-red-600 animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-700 dark:text-red-400">
          <p className="font-semibold mb-2">Error loading videos:</p>
          <p className="text-sm">{error}</p>
          <p className="text-xs mt-2 opacity-75">
            Make sure your YouTube API key is valid and has the YouTube Data API v3 enabled.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>
      )}
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Results for "{searchQuery}"</h2>

      {videos.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No videos found. Try searching for something else.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {videos.map((video) => (
            <VideoCard key={video.id.videoId} video={video} onClick={() => onSelectVideo(video)} />
          ))}
        </div>
      )}
    </div>
  )
}
