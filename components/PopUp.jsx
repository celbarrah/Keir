"use client"

import { motion, AnimatePresence } from "framer-motion"
import React, { useEffect } from "react"
import Script from "next/script"

export default function Popup({ show, onClose,children}) {
    useEffect(() => {
    if (show && window.instgrm) {
      window.instgrm.Embeds.process()
    }
  }, [show])
  return (
    <>
      {/* Load external script safely */}
      <Script
        src="https://link.clientx.ai/js/form_embed.js"
        strategy="afterInteractive"
      />

      <AnimatePresence>
        {show && (
          <>
          <script async src="https://www.instagram.com/embed.js"></script>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />

            {/* Popup Content */}
            <motion.div
              className="fixed z-50 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
             bg-white rounded-2xl shadow-2xl
             w-[92%] max-w-4xl
             h-[85vh] flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.8 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-3 z-50 right-3 cursor-pointer text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>

              {/* Embedded Form */}
              {children}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}