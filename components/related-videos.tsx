"use client"

import { formatDistanceToNow } from "date-fns"

interface RelatedVideosProps {
  videos: any[]
  onSelectVideo?: (video: any) => void
}

function formatViewCount(count: string): string {
  const num = Number.parseInt(count)
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}

export default function RelatedVideos({ videos, onSelectVideo }: RelatedVideosProps) {
  if (!videos || videos.length === 0) {
    return null
  }

  return (
    <div className="bg-gray-50 dark:bg-slate-800/50 rounded-lg p-4">
      <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Related Videos</h2>
      <div className="space-y-3">
        {videos.map((video) => {
          const viewCount = video.viewCount ? formatViewCount(video.viewCount) : "0"
          const publishedAt = new Date(video.snippet.publishedAt)

          return (
            <div
              key={video.id.videoId}
              onClick={() => onSelectVideo?.(video)}
              className="group cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg overflow-hidden transition-colors p-2"
            >
              <div className="flex gap-2">
                {/* Thumbnail */}
                <img
                  src={video.snippet.thumbnails.default?.url || "/placeholder.svg"}
                  alt={video.snippet.title}
                  className="w-20 h-12 rounded object-cover flex-shrink-0 group-hover:scale-105 transition-transform"
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-semibold line-clamp-2 text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">
                    {video.snippet.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-1">
                    {video.snippet.channelTitle}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
                    {viewCount} views • {formatDistanceToNow(publishedAt, { addSuffix: true })}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
