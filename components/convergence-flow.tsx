"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface SourceNode {
  id: string
  label: string
  icon: string
  x: number
  y: number
  delay: number
}

const sources: SourceNode[] = [
  { id: "gmail", label: "Gmail", icon: "/logo-gmail.png", x: 5, y: 12, delay: 0 },
  { id: "outlook", label: "Outlook", icon: "/logo-outlook.png", x: 2, y: 38, delay: 0.4 },
  { id: "phone", label: "Llamadas", icon: "/logo-phone.png", x: 8, y: 62, delay: 0.8 },
  { id: "whatsapp", label: "WhatsApp", icon: "/logo-whatsapp.svg", x: 3, y: 85, delay: 1.2 },
  { id: "drive", label: "Drive", icon: "/logo-drive.png", x: 12, y: 48, delay: 0.6 },
]

const outputs = [
  { id: "pagos", label: "Pagos gestionados", delay: 0.2 },
  { id: "actas", label: "Actas generadas", delay: 0.5 },
  { id: "notif", label: "Notificaciones enviadas", delay: 0.8 },
  { id: "docs", label: "Documentos organizados", delay: 1.1 },
]

// Floating dot that travels along a path
function FlowDot({ pathId, delay, duration, color }: { pathId: string; delay: number; duration: number; color: string }) {
  return (
    <motion.circle
      r="3"
      fill={color}
      initial={{ offsetDistance: "0%" }}
      animate={{ offsetDistance: "100%" }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
        repeatDelay: 1,
      }}
      style={{
        offsetPath: `path("${pathId}")`,
        filter: `drop-shadow(0 0 6px ${color})`,
      }}
    />
  )
}

export function ConvergenceFlow() {
  return (
    <div className="relative w-full max-w-6xl mx-auto h-[500px] md:h-[550px]">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1000 500"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Gradient for flow lines - left side (incoming) */}
          <linearGradient id="flow-grad-in" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F44D7B" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#F44D7B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F44D7B" stopOpacity="0.8" />
          </linearGradient>
          {/* Gradient for flow lines - right side (outgoing) */}
          <linearGradient id="flow-grad-out" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F44D7B" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
          </linearGradient>
          {/* Glow filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Incoming flow paths (chaotic left side → center) */}
        {/* Gmail path */}
        <motion.path
          d="M 50 60 C 150 55, 200 90, 300 120 S 400 180, 480 240"
          stroke="url(#flow-grad-in)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.2, ease: "easeOut" }}
        />
        {/* Outlook path */}
        <motion.path
          d="M 30 180 C 100 175, 180 160, 280 190 S 400 220, 480 245"
          stroke="url(#flow-grad-in)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
        />
        {/* Phone path */}
        <motion.path
          d="M 70 310 C 140 300, 220 280, 320 270 S 420 260, 480 250"
          stroke="url(#flow-grad-in)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.9, ease: "easeOut" }}
        />
        {/* WhatsApp path */}
        <motion.path
          d="M 20 420 C 100 400, 200 360, 320 320 S 430 280, 480 255"
          stroke="url(#flow-grad-in)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 1.3, ease: "easeOut" }}
        />
        {/* Drive path */}
        <motion.path
          d="M 100 240 C 180 235, 260 230, 360 240 S 440 245, 480 248"
          stroke="url(#flow-grad-in)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.7, ease: "easeOut" }}
        />

        {/* Outgoing flow paths (center → organized right side) */}
        <motion.path
          d="M 520 240 C 580 200, 650 150, 750 100 S 850 70, 940 60"
          stroke="url(#flow-grad-out)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 2.2, ease: "easeOut" }}
        />
        <motion.path
          d="M 520 245 C 580 230, 660 200, 760 190 S 870 180, 940 180"
          stroke="url(#flow-grad-out)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 2.5, ease: "easeOut" }}
        />
        <motion.path
          d="M 520 250 C 580 265, 660 290, 760 300 S 870 310, 940 310"
          stroke="url(#flow-grad-out)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 2.8, ease: "easeOut" }}
        />
        <motion.path
          d="M 520 255 C 580 290, 660 350, 760 390 S 860 420, 940 430"
          stroke="url(#flow-grad-out)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 3.1, ease: "easeOut" }}
        />

        {/* Animated flowing dots on incoming paths */}
        <FlowDot pathId="M 50 60 C 150 55, 200 90, 300 120 S 400 180, 480 240" delay={2.5} duration={3} color="#F44D7B" />
        <FlowDot pathId="M 30 180 C 100 175, 180 160, 280 190 S 400 220, 480 245" delay={3} duration={3.2} color="#F44D7B" />
        <FlowDot pathId="M 70 310 C 140 300, 220 280, 320 270 S 420 260, 480 250" delay={3.5} duration={2.8} color="#F44D7B" />
        <FlowDot pathId="M 20 420 C 100 400, 200 360, 320 320 S 430 280, 480 255" delay={4} duration={3.5} color="#F44D7B" />
        <FlowDot pathId="M 100 240 C 180 235, 260 230, 360 240 S 440 245, 480 248" delay={3.2} duration={2.6} color="#F44D7B" />

        {/* Animated flowing dots on outgoing paths */}
        <FlowDot pathId="M 520 240 C 580 200, 650 150, 750 100 S 850 70, 940 60" delay={4.5} duration={2.5} color="#10b981" />
        <FlowDot pathId="M 520 245 C 580 230, 660 200, 760 190 S 870 180, 940 180" delay={5} duration={2.8} color="#10b981" />
        <FlowDot pathId="M 520 250 C 580 265, 660 290, 760 300 S 870 310, 940 310" delay={5.3} duration={2.6} color="#10b981" />
        <FlowDot pathId="M 520 255 C 580 290, 660 350, 760 390 S 860 420, 940 430" delay={5.6} duration={3} color="#10b981" />
      </svg>

      {/* Left side: Source icons (chaotic, scattered) */}
      {[
        { src: "/logo-gmail.png", alt: "Gmail", top: "5%", left: "2%", size: 52, delay: 0 },
        { src: "/logo-outlook.png", alt: "Outlook", top: "30%", left: "0%", size: 48, delay: 0.3 },
        { src: "/logo-phone.png", alt: "Llamadas", top: "56%", left: "4%", size: 50, delay: 0.6 },
        { src: "/logo-whatsapp.svg", alt: "WhatsApp", top: "80%", left: "0%", size: 50, delay: 0.9 },
        { src: "/logo-drive.png", alt: "Drive", top: "43%", left: "7%", size: 46, delay: 0.5 },
      ].map((source, i) => (
        <motion.div
          key={source.alt}
          className="absolute z-10"
          style={{ top: source.top, left: source.left }}
          initial={{ opacity: 0, x: -30, rotate: -10 + i * 5 }}
          animate={{
            opacity: 1,
            x: 0,
            rotate: 0,
            y: [0, -4, 0, 3, 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: source.delay + 0.5 },
            x: { duration: 0.8, delay: source.delay + 0.5 },
            rotate: { duration: 0.8, delay: source.delay + 0.5 },
            y: { duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: source.delay + 1.5 },
          }}
          whileHover={{ scale: 1.15, rotate: 3 }}
        >
          <div className="rounded-xl bg-white/80 backdrop-blur-sm p-2 shadow-lg border border-gray-100/50">
            <Image
              src={source.src}
              alt={source.alt}
              width={source.size}
              height={source.size}
              className="object-contain"
            />
          </div>
        </motion.div>
      ))}

      {/* Center: Ciudadela logo - large and prominent */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.8, type: "spring", bounce: 0.3 }}
      >
        {/* Pulsing rings */}
        <motion.div
          className="absolute inset-0 -m-6 rounded-full border border-[#F44D7B]/20"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute inset-0 -m-12 rounded-full border border-[#F44D7B]/10"
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.05, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-white shadow-2xl border border-gray-100 flex items-center justify-center">
          <Image
            src="/logo-ciudadela.png"
            alt="Ciudadela"
            width={56}
            height={56}
            className="object-contain md:w-16 md:h-16"
          />
        </div>
      </motion.div>

      {/* Right side: Output badges (organized, clean) */}
      {[
        { label: "Pagos gestionados", icon: "✓", top: "6%", right: "1%", delay: 2.4 },
        { label: "Actas generadas", icon: "✓", top: "30%", right: "0%", delay: 2.7 },
        { label: "Notificaciones enviadas", icon: "✓", top: "56%", right: "0%", delay: 3 },
        { label: "Documentos organizados", icon: "✓", top: "82%", right: "1%", delay: 3.3 },
      ].map((output, i) => (
        <motion.div
          key={output.label}
          className="absolute z-10"
          style={{ top: output.top, right: output.right }}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: output.delay }}
        >
          <motion.div
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-md border border-emerald-100/50"
            animate={{ y: [0, -3, 0, 2, 0] }}
            transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: output.delay + 1 }}
            whileHover={{ scale: 1.05 }}
          >
            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">
              {output.icon}
            </span>
            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
              {output.label}
            </span>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
