"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Particles } from "@/components/particles"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      <Particles
        className="absolute inset-0"
        quantity={80}
        color="#F44D7B"
        size={0.6}
        staticity={40}
        ease={40}
      />
      <div className="relative max-w-6xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <a
            href="#demo"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-sm text-gray-700 hover:bg-gray-200 transition-colors"
          >
            <span className="px-2 py-0.5 rounded-full bg-[#F44D7B] text-white text-xs font-medium">
              Nuevo
            </span>
            <span>Descubre la nueva versión de Ciudadela</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center mb-6"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight text-balance">
            Gestión de comunidades
            <br />
            <span className="text-[#F44D7B]">simplificada.</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 text-pretty"
        >
          Potente, flexible y fácil de usar. Ciudadela te permite gestionar
          tu comunidad residencial de forma eficiente y profesional.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button
            size="lg"
            className="relative bg-[#F44D7B] hover:bg-[#e03d6b] text-white px-8 h-12 text-base"
          >
            <div
              className={cn(
                "-inset-px pointer-events-none absolute rounded-[inherit] border-2 border-transparent border-inset [mask-clip:padding-box,border-box]",
                "[mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
              )}
            >
              <motion.div
                className="absolute aspect-square bg-gradient-to-r from-transparent via-white to-white"
                animate={{
                  offsetDistance: ["0%", "100%"],
                }}
                style={{
                  width: 20,
                  offsetPath: `rect(0 auto auto 0 round ${20}px)`,
                }}
                transition={{
                  repeat: Number.POSITIVE_INFINITY,
                  duration: 5,
                  ease: "linear",
                }}
              />
            </div>
            Solicitar Demo
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 h-12 text-base"
          >
            Contactar Ventas
          </Button>
        </motion.div>

        {/* Platform Screenshot */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative"
        >
          <div className="relative mx-auto max-w-5xl">
            {/* Browser frame */}
            <div className="rounded-xl overflow-hidden border border-gray-200 shadow-2xl bg-white">
              {/* Browser header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-4 py-1 rounded-md bg-white border border-gray-200 text-sm text-gray-500 max-w-md w-full text-center">
                    app.ciudadela.eu
                  </div>
                </div>
              </div>
              {/* Screenshot */}
              <Image
                src="/platform-screenshot.png"
                alt="Plataforma Ciudadela - Dashboard de gestión de comunidades"
                width={1200}
                height={750}
                className="w-full h-auto"
                priority
              />
            </div>

            {/* Gradient fade at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
