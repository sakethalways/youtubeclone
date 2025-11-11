"use client"

import { Mail, Phone } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-700 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">VidStream</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              A modern video streaming platform built for educational purposes.
            </p>
          </div>

          {/* Designer Credit */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Website Designed By</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">Saketh Muthyapuwar</p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Contact</h3>
            <div className="space-y-2">
              <a
                href="tel:9550574212"
                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-500 transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 9550574212
              </a>
              <a
                href="mailto:muthyapuwarsaketh@gmail.com"
                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-500 transition-colors"
              >
                <Mail className="w-4 h-4" />
                muthyapuwarsaketh@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 dark:border-slate-700 mt-8 pt-8">
          <p className="text-center text-xs text-gray-600 dark:text-gray-400">
            © 2025 VidStream. Built for educational purposes. All rights reserved. Respect copyright and YouTube's terms
            of service.
          </p>
        </div>
      </div>
    </footer>
  )
}
