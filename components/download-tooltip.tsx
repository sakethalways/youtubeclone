"use client"

import { Download } from "lucide-react"
import { useState } from "react"

export default function DownloadTooltip() {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <div className="relative group">
      <a
        href="https://en1.savefrom.net/1-youtube-video-downloader-13sg/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Download videos in MP4 or MP3 format"
      >
        <Download className="w-4 h-4" />
        <span className="text-sm font-medium hidden sm:inline">Download</span>
      </a>

      {showTooltip && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg whitespace-nowrap z-40 pointer-events-none shadow-lg">
          Download MP4 or MP3 videos. Copy the YouTube link, then click "Go" to download.
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-b-gray-900 dark:border-b-gray-700"></div>
        </div>
      )}
    </div>
  )
}
