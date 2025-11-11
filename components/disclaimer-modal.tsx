"use client"

import { useState } from "react"
import { FileText, X } from "lucide-react"

export default function DisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Disclaimer Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
        aria-label="View disclaimer and legal information"
      >
        <FileText className="w-4 h-4" />
        <span className="text-sm font-medium hidden sm:inline">Disclaimer</span>
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-2xl max-h-[80vh] overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Legal Disclaimer</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6 text-gray-700 dark:text-gray-300">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Educational Purpose</h3>
                <p className="text-sm leading-relaxed">
                  This website is built for educational and entertainment purposes only. It is a demonstration of web
                  development capabilities and is not intended for any commercial use or data harvesting.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No Data Theft</h3>
                <p className="text-sm leading-relaxed">
                  This platform does not collect, store, or steal any personal data from users or YouTube. We do not
                  track user behavior beyond what is necessary for the application to function. No personal information
                  is sold or shared with third parties.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">YouTube API Terms</h3>
                <p className="text-sm leading-relaxed">
                  This application uses the YouTube Data API v3 in compliance with Google's Terms of Service. Users must
                  respect YouTube's terms and intellectual property rights. Content displayed is subject to YouTube's
                  copyright policies.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Rate Limiting</h3>
                <p className="text-sm leading-relaxed">
                  <span className="font-semibold text-red-600 dark:text-red-400">
                    Rate Limit: 10,000 API units per day
                  </span>
                  . Each search or data fetch consumes API quota. When the limit is reached, the service may be
                  temporarily unavailable until the quota resets at midnight UTC.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">User Responsibility</h3>
                <p className="text-sm leading-relaxed">
                  Users are responsible for their own use of this platform. Do not use this site to violate any laws,
                  infringe copyrights, or engage in harassment. The creators are not responsible for user-generated
                  actions.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Disclaimer of Liability</h3>
                <p className="text-sm leading-relaxed">
                  This service is provided "as is" without any warranties. The creators are not liable for any damages,
                  data loss, or service interruptions. Use at your own risk.
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-xs text-blue-800 dark:text-blue-300">
                  By using this website, you agree to these terms and conditions. If you do not agree, please do not use
                  this service.
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 p-4 border-t border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex justify-end gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
