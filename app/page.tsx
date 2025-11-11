"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import SearchResults from "@/components/search-results"
import VideoPlayer from "@/components/video-player"
import Footer from "@/components/footer"

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedDarkMode = localStorage.getItem("darkMode") === "true"
    setIsDarkMode(savedDarkMode)
    if (savedDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setSelectedVideo(null)
  }

  const handleToggleDarkMode = () => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)
    localStorage.setItem("darkMode", String(newDarkMode))
    if (newDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header
        onSearch={handleSearch}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        onSearching={() => setSelectedVideo(null)}
      />

      <main className="flex-1">
        {selectedVideo ? (
          <VideoPlayer
            video={selectedVideo}
            onBack={() => setSelectedVideo(null)}
            isDarkMode={isDarkMode}
            onSelectVideo={setSelectedVideo}
          />
        ) : (
          <SearchResults searchQuery={searchQuery} onSelectVideo={setSelectedVideo} onBack={() => setSearchQuery("")} />
        )}
      </main>

      <Footer />
    </div>
  )
}
