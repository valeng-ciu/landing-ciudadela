"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Grid layout: 7 columns x 5 rows = 35 cells
// Icons placed at specific positions, rest are empty placeholders
// Positions reference the Lattice-style scattered layout
const COLS = 7
const ROWS = 5

type CellType = "empty" | "icon"

interface GridCell {
  type: CellType
  icon?: string
  iosPhone?: boolean
  float?: { y: number[]; rotate: number[]; duration: number; delay: number }
}

const grid: GridCell[] = Array(COLS * ROWS).fill({ type: "empty" as CellType })

// Place icons at scattered positions (row * COLS + col)
const iconPlacements: Record<number, Omit<GridCell, "type">> = {
  // Row 0: col 1, col 5
  1: { icon: "/logo-outlook.png", float: { y: [0, -5, 0], rotate: [0, -1, 0], duration: 4.5, delay: 0 } },
  // Row 1: col 0, col 3, col 6
  7: { icon: "/logo-gmail.png", float: { y: [0, -6, 0], rotate: [0, 1.5, 0], duration: 4, delay: 0.2 } },
  10: { icon: "/logo-drive.png", float: { y: [0, -4, 0], rotate: [0, -1.5, 0], duration: 5, delay: 0.5 } },
  // Row 3: col 0, col 6
  22: { iosPhone: true, float: { y: [0, -7, 0], rotate: [0, 1, 0], duration: 3.8, delay: 0.8 } },
  // Row 4: col 2, col 4
  30: { icon: "/logo-outlook.png", float: { y: [0, -5, 0], rotate: [0, 1, 0], duration: 4.2, delay: 0.3 } },
  32: { icon: "/logo-gmail.png", float: { y: [0, -4, 0], rotate: [0, -1, 0], duration: 4.8, delay: 0.6 } },
}

// iOS Phone icon SVG
function IosPhoneIcon() {
  return (
    <svg viewBox="0 0 120 120" className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-md">
      <rect width="120" height="120" rx="26" fill="url(#ios-phone-grad-grid)" />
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
        <linearGradient id="ios-phone-grad-grid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#65D36E" />
          <stop offset="100%" stopColor="#2DB83D" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function GridCellComponent({ cell }: { cell: GridCell & { index: number } }) {
  const isIcon = cell.type === "icon"

  if (!isIcon) {
    return (
      <div className="w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] rounded-2xl bg-[#EAE7E3]/60" />
    )
  }

  return (
    <motion.div
      className="w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] rounded-2xl bg-white shadow-sm border border-gray-100 grid place-items-center cursor-pointer"
      animate={cell.float ? { y: cell.float.y, rotate: cell.float.rotate } : undefined}
      transition={
        cell.float
          ? {
              duration: cell.float.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: cell.float.delay,
            }
          : undefined
      }
      whileHover={{ y: -4, scale: 1.05 }}
    >
      {cell.iosPhone ? (
        <IosPhoneIcon />
      ) : cell.icon ? (
        <Image
          src={cell.icon}
          alt=""
          width={48}
          height={48}
          className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
        />
      ) : null}
    </motion.div>
  )
}

export function IntegrationsGrid() {
  // Build the grid
  const cells = grid.map((_, i) => {
    const placement = iconPlacements[i]
    if (placement) {
      return { type: "icon" as CellType, ...placement, index: i }
    }
    return { type: "empty" as CellType, index: i }
  })

  return (
    <section className="relative py-24 px-4 bg-[#F5F3F0] overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        {/* Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-3 sm:gap-4 justify-items-center">
          {cells.map((cell, i) => (
            <GridCellComponent key={i} cell={cell} />
          ))}
        </div>

        {/* Center overlay text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="pointer-events-auto text-center max-w-lg px-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Todo lo que necesitas,{" "}
              <span className="text-[#F44D7B]">en una sola plataforma</span>
            </h2>
            <Button
              size="lg"
              className="bg-[#F44D7B] hover:bg-[#e03d6b] text-white px-8 h-12 text-base rounded-full"
            >
              Solicitar Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
