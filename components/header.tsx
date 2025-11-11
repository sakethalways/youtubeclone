"use client"
import SearchBar from "./search-bar"
import DisclaimerModal from "./disclaimer-modal"
import DownloadTooltip from "./download-tooltip"
import { Moon, Sun } from "lucide-react"

interface HeaderProps {
  onSearch: (query: string) => void
  isDarkMode: boolean
  onToggleDarkMode: () => void
  onSearching?: () => void
}

export default function Header({ onSearch, isDarkMode, onToggleDarkMode, onSearching }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">▶</span>
          </div>
          <span className="font-bold text-xl hidden sm:inline text-gray-900 dark:text-white">VidStream</span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <SearchBar onSearch={onSearch} onSearching={onSearching} />
        </div>

        <div className="flex items-center gap-2">
          <DisclaimerModal />
          <DownloadTooltip />

          {/* Theme Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-gray-600" />}
          </button>
        </div>
      </div>
    </header>
  )
}
