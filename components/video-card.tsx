"use client"

import { formatDistanceToNow } from "date-fns"

interface VideoCardProps {
  video: any
  onClick: () => void
}

function parseDuration(duration: string): string {
  const regex = /PT(\d+H)?(\d+M)?(\d+S)?/
  const matches = duration.match(regex)

  const hours = Number.parseInt(matches?.[1] || "0")
  const minutes = Number.parseInt(matches?.[2] || "0")
  const seconds = Number.parseInt(matches?.[3] || "0")

  let result = ""
  if (hours > 0) result += `${hours}:`
  result += `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`

  return result
}

function formatViewCount(count: string): string {
  const num = Number.parseInt(count)
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
  const duration = video.duration ? parseDuration(video.duration) : "0:00"
  const viewCount = video.viewCount ? formatViewCount(video.viewCount) : "0"
  const publishedAt = new Date(video.snippet.publishedAt)

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 transform"
    >
      {/* Thumbnail */}
      <div className="relative bg-gray-200 dark:bg-slate-700 aspect-video overflow-hidden rounded-lg">
        <img
          src={video.snippet.thumbnails.medium?.url || "/placeholder.svg"}
          alt={video.snippet.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs font-semibold px-2 py-1 rounded">
          {duration}
        </div>
      </div>

      {/* Video Info */}
      <div className="mt-3 p-2">
        <h3 className="font-semibold text-sm line-clamp-2 text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">
          {video.snippet.title}
        </h3>
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 line-clamp-1">{video.snippet.channelTitle}</p>
        <div className="flex gap-2 text-xs text-gray-500 dark:text-gray-500 mt-1">
          <span>{viewCount} views</span>
          <span>•</span>
          <span>{formatDistanceToNow(publishedAt, { addSuffix: true })}</span>
        </div>
      </div>
    </div>
  )
}
