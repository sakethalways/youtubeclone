"use client"

import { ArrowLeft, ThumbsUp, Music } from "lucide-react"
import { useState, useEffect } from "react"
import { formatDistanceToNow } from "date-fns"
import RelatedVideos from "./related-videos"

interface VideoPlayerProps {
  video: any
  onBack: () => void
  isDarkMode: boolean
  onSelectVideo?: (video: any) => void
}

function formatViewCount(count: string): string {
  const num = Number.parseInt(count)
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}

export default function VideoPlayer({ video, onBack, isDarkMode, onSelectVideo }: VideoPlayerProps) {
  const [liked, setLiked] = useState(false)
  const [channelInfo, setChannelInfo] = useState<any>(null)
  const [relatedVideos, setRelatedVideos] = useState<any[]>([])
  const [showWave, setShowWave] = useState(false)

  const videoId = video.id.videoId
  const viewCount = video.viewCount ? formatViewCount(video.viewCount) : "0"
  const publishedAt = new Date(video.snippet.publishedAt)

  useEffect(() => {
    const fetchChannelInfo = async () => {
      try {
        const response = await fetch(
          `/api/channel?channelId=${encodeURIComponent(video.snippet.channelId)}&videoId=${encodeURIComponent(videoId)}`,
        )
        if (response.ok) {
          const data = await response.json()
          setChannelInfo(data.channel)
          setRelatedVideos(data.related || [])
        }
      } catch (error) {
        console.error("[v0] Failed to fetch channel info:", error)
      }
    }

    fetchChannelInfo()
  }, [video, videoId])

  return (
    <div className="min-h-screen bg-background text-foreground pb-12">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Results
        </button>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video Player Column */}
          <div className="lg:col-span-2">
            {/* Video Container with Wave Animation */}
            <div
              className="bg-black rounded-lg overflow-hidden aspect-video mb-6 relative group"
              onMouseEnter={() => setShowWave(true)}
              onMouseLeave={() => setShowWave(false)}
            >
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                title={video.snippet.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              />
              {showWave && (
                <div className="absolute bottom-4 left-4 flex items-center gap-1 opacity-90">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-1 bg-red-500 rounded-full animate-pulse"
                      style={{
                        height: "4px",
                        animation: `wave 0.6s ease-in-out ${i * 0.1}s infinite`,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Video Info */}
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{video.snippet.title}</h1>

              {/* Channel Info & Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200 dark:border-slate-700 pb-4">
                <div className="flex items-center gap-3">
                  {channelInfo?.profileImage ? (
                    <img
                      src={channelInfo.profileImage || "/placeholder.svg"}
                      alt={video.snippet.channelTitle}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center text-white font-bold">
                      {video.snippet.channelTitle[0]}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{video.snippet.channelTitle}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {viewCount} views • {formatDistanceToNow(publishedAt, { addSuffix: true })}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setLiked(!liked)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors ${
                    liked
                      ? "bg-red-600 text-white"
                      : "bg-gray-100 dark:bg-slate-800 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-slate-700"
                  }`}
                >
                  <ThumbsUp className="w-5 h-5" />
                  <span className="hidden sm:inline">{liked ? "Liked" : "Like"}</span>
                </button>
              </div>

              {/* Description */}
              <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                  <Music className="w-4 h-4" />
                  About
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {channelInfo?.description || video.snippet.description || "No description available"}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar - Related Videos */}
          <div className="hidden lg:block">
            <RelatedVideos videos={relatedVideos} onSelectVideo={onSelectVideo} />
          </div>
        </div>

        {/* Related Videos for Mobile */}
        {relatedVideos.length > 0 && (
          <div className="lg:hidden mt-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Related Videos</h2>
            <RelatedVideos videos={relatedVideos} onSelectVideo={onSelectVideo} />
          </div>
        )}
      </div>

      {/* Wave animation keyframes */}
      <style>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(0.5); opacity: 0.5; }
          50% { transform: scaleY(1); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
