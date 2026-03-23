"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { FlickeringGrid } from "@/components/flickering-grid"

export function CtaSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Flickering Grid Background */}
      <div className="absolute inset-0">
        <FlickeringGrid
          squareSize={4}
          gridGap={6}
          flickerChance={0.3}
          color="#F44D7B"
          maxOpacity={0.25}
          className="absolute inset-0"
        />
        {/* Top fade for smooth transition from previous section */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none" />
        {/* Radial fade so text area stays readable */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.4)_60%,rgba(255,255,255,0)_100%)]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h3
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight leading-[1.15] mb-6"
        >
          Tu comunidad merece tu mejor versión,{" "}
          <span className="text-[#F44D7B]">
            no tu versión más agotada.
          </span>
        </motion.h3>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="text-base sm:text-lg text-gray-500 leading-relaxed max-w-2xl mx-auto mb-10"
        >
          Deja de gestionar incendios y empieza a liderar comunidades.
          Devuélvele la excelencia a tu despacho y recupérate las tardes de
          los domingos. El futuro de la administración de fincas no es
          trabajar más horas, sino trabajar con más sentido.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        >
          <Button
            size="lg"
            className={cn(
              "relative bg-[#F44D7B] hover:bg-[#e03d6b] text-white",
              "px-8 h-13 text-base font-medium rounded-full cursor-pointer",
              "transition-all duration-200 hover:shadow-lg hover:shadow-[#F44D7B]/25"
            )}
          >
            {/* Animated border glow */}
            <div
              className={cn(
                "-inset-px pointer-events-none absolute rounded-[inherit] border-2 border-transparent border-inset",
                "[mask-clip:padding-box,border-box] [mask-composite:intersect]",
                "[mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
              )}
            >
              <motion.div
                className="absolute aspect-square bg-gradient-to-r from-transparent via-white to-white"
                animate={{ offsetDistance: ["0%", "100%"] }}
                style={{
                  width: 20,
                  offsetPath: `rect(0 auto auto 0 round 20px)`,
                }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "linear",
                }}
              />
            </div>
            Transformar mi despacho ahora
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
