"use client"

import React from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const integrations = [
  { name: "Gmail", logo: "/logo-gmail.png" },
  { name: "Outlook", logo: "/logo-outlook.png" },
  { name: "Llamadas", type: "ios-phone" as const },
  { name: "Drive", logo: "/logo-drive.png" },
]

// iOS-style Phone icon as inline SVG
function IosPhoneIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
      <rect width="120" height="120" rx="26" fill="url(#ios-phone-grad)" />
      <g transform="translate(28, 28) scale(2.67)">
        <path
          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
          fill="none"
          stroke="white"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <linearGradient id="ios-phone-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#65D36E" />
          <stop offset="100%" stopColor="#2DB83D" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// Subtle floating animation configs for each logo - all different
const floatVariants = [
  { y: [0, -6, 0], rotate: [0, 1.5, 0] },
  { y: [0, -5, 0], rotate: [0, -1, 0] },
  { y: [0, -7, 0], rotate: [0, 1, 0] },
  { y: [0, -4, 0], rotate: [0, -1.5, 0] },
]
const floatDurations = [4, 4.5, 3.8, 5]

export function IntegrationsFlow({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex w-full max-w-[600px] flex-col items-center",
        className
      )}
    >
      {/* Top row: Integration logos */}
      <div className="flex w-full items-center justify-center gap-8 sm:gap-14 mb-4">
        {integrations.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
          >
            <motion.div
              className="relative h-14 w-14 sm:h-16 sm:w-16 cursor-pointer"
              animate={floatVariants[i]}
              transition={{
                duration: floatDurations[i],
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
              whileHover={{ y: -8, scale: 1.15 }}
            >
              {item.type === "ios-phone" ? (
                <IosPhoneIcon />
              ) : (
                <Image
                  src={item.logo!}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="object-contain w-full h-full drop-shadow-md"
                />
              )}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* SVG Flow Lines */}
      <svg
        className="w-full text-gray-300"
        viewBox="0 0 200 60"
        height="120"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Paths - curved and organic */}
        <g
          stroke="currentColor"
          fill="none"
          strokeWidth="0.5"
          strokeDasharray="100 100"
          pathLength="100"
        >
          <path d="M 31 0 C 31 20, 60 30, 100 46" />
          <path d="M 77 0 C 77 18, 88 28, 100 46" />
          <path d="M 124 0 C 124 18, 112 28, 100 46" />
          <path d="M 170 0 C 170 20, 140 30, 100 46" />
          <animate
            attributeName="stroke-dashoffset"
            from="100"
            to="0"
            dur="1.2s"
            fill="freeze"
            calcMode="spline"
            keySplines="0.25,0.1,0.5,1"
            keyTimes="0; 1"
          />
        </g>

        {/* Light trails */}
        <g mask="url(#int-mask-1)">
          <circle className="int-light-1" cx="0" cy="0" r="10" fill="url(#int-pink-grad)" />
        </g>
        <g mask="url(#int-mask-2)">
          <circle className="int-light-2" cx="0" cy="0" r="10" fill="url(#int-pink-grad)" />
        </g>
        <g mask="url(#int-mask-3)">
          <circle className="int-light-3" cx="0" cy="0" r="10" fill="url(#int-pink-grad)" />
        </g>
        <g mask="url(#int-mask-4)">
          <circle className="int-light-4" cx="0" cy="0" r="10" fill="url(#int-pink-grad)" />
        </g>

        <defs>
          <mask id="int-mask-1">
            <path d="M 31 0 C 31 20, 60 30, 100 46" strokeWidth="0.6" stroke="white" />
          </mask>
          <mask id="int-mask-2">
            <path d="M 77 0 C 77 18, 88 28, 100 46" strokeWidth="0.6" stroke="white" />
          </mask>
          <mask id="int-mask-3">
            <path d="M 124 0 C 124 18, 112 28, 100 46" strokeWidth="0.6" stroke="white" />
          </mask>
          <mask id="int-mask-4">
            <path d="M 170 0 C 170 20, 140 30, 100 46" strokeWidth="0.6" stroke="white" />
          </mask>
          <radialGradient id="int-pink-grad" fx="1">
            <stop offset="0%" stopColor="#F44D7B" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
      </svg>

      {/* Ciudadela Logo - Big and prominent */}
      <motion.div
        className="relative -mt-2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        {/* Pulsing rings */}
        <motion.div
          className="absolute inset-0 m-auto h-28 w-28 rounded-full border border-[#F44D7B]/10"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 m-auto h-36 w-36 rounded-full border border-[#F44D7B]/5"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />

        {/* Logo container */}
        <div className="relative z-10 grid h-24 w-24 place-items-center rounded-full bg-white shadow-lg border border-gray-100">
          <Image
            src="/logo-ciudadela.png"
            alt="Ciudadela"
            width={56}
            height={56}
            className="object-contain"
          />
        </div>
      </motion.div>
    </div>
  )
}
