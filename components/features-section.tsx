"use client"

import { cn } from "@/lib/utils"
import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

import {
  Users,
  Mail,
  ClipboardList,
  Receipt,
  CalendarCheck,
  Landmark,
  ArrowUpRight,
  MessageSquare,
  BarChart3,
  Shield,
} from "lucide-react"

/* ──────────────── Animated counter ──────────────── */
const AnimatedCounter = ({
  value,
  suffix = "",
  duration = 2,
}: {
  value: number
  suffix?: string
  duration?: number
}) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const increment = value / (duration * 60)
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [isInView, value, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  )
}

/* ──────────────── Stagger animation variants ──────────────── */
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

/* ──────────────── Bento Card wrapper with hover ──────────────── */
function BentoCard({
  children,
  className,
  variants,
}: {
  children: React.ReactNode
  className?: string
  variants?: typeof item
}) {
  return (
    <motion.div
      variants={variants}
      whileHover={{
        y: -4,
        transition: { duration: 0.25, ease: "easeOut" },
      }}
      className={cn(
        "group relative overflow-hidden rounded-3xl transition-all duration-300 cursor-pointer",
        className
      )}
    >
      {/* Shine sweep on hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/8 to-transparent pointer-events-none z-10" />
      {children}
    </motion.div>
  )
}

/* ──────────────── Icon box with hover scale ──────────────── */
function IconBox({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-250 group-hover:scale-110",
        className
      )}
    >
      {children}
    </div>
  )
}

/* ──────────────── Hover arrow ──────────────── */
function HoverArrow() {
  return (
    <div className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250">
      <ArrowUpRight className="w-4 h-4 text-[#F44D7B]" />
    </div>
  )
}

/* ──────────────── Main Section ──────────────── */
export function FeaturesSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  return (
    <section
      ref={sectionRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-28"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="text-center mb-12 lg:mb-16"
      >
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase text-[#F44D7B] bg-[#F44D7B]/8 rounded-full mb-4"
        >
          Funcionalidades
        </motion.span>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
          Todo lo que necesitas,{" "}
          <span className="text-[#F44D7B]">unificado</span>
        </h2>
        <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
          Incidencias, contabilidad, juntas y proveedores en una sola plataforma.
          Sin cambiar de herramienta, sin perder contexto.
        </p>
      </motion.div>

      {/* ── Bento Grid ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
      >
        {/* ── Card 1: Incidencias (Large — spans 2 cols) ── */}
        <BentoCard
          variants={item}
          className="md:col-span-2 bg-[#FAF9F7] border border-gray-200/80 p-6 sm:p-8 hover:shadow-xl hover:shadow-[#F44D7B]/8 hover:border-[#F44D7B]/20"
        >
          <IconBox className="bg-[#F44D7B]/10">
            <ClipboardList className="w-5 h-5 text-[#F44D7B]" />
          </IconBox>
          <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">
            Incidencias centralizadas
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-5">
            Todas las incidencias de tus comunidades en un solo panel. Asigna
            responsables, comunica con proveedores y mantén al vecino informado
            en cada paso.
          </p>

          {/* Mini feature pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { icon: Users, label: "Asignación" },
              { icon: Mail, label: "Notificaciones" },
              { icon: ClipboardList, label: "Historial" },
            ].map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-gray-100 text-xs font-medium text-gray-700 transition-colors duration-200 group-hover:border-[#F44D7B]/20"
              >
                <f.icon className="w-3.5 h-3.5 text-[#F44D7B]" />
                {f.label}
              </span>
            ))}
          </div>

          <HoverArrow />
        </BentoCard>

        {/* ── Card 2: Stats (compact) ── */}
        <BentoCard
          variants={item}
          className="bg-gradient-to-br from-[#F44D7B] to-[#e03060] p-6 sm:p-8 text-white hover:shadow-xl hover:shadow-[#F44D7B]/25"
        >
          <div className="flex flex-col h-full justify-between">
            <div>
              <IconBox className="bg-white/15">
                <BarChart3 className="w-5 h-5 text-white" />
              </IconBox>
              <h3 className="text-lg font-bold mb-1">
                Resultados reales
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Nuestros clientes ya lo notan
              </p>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold">
                  <AnimatedCounter value={40} suffix="%" />
                </span>
                <span className="text-white/60 text-xs">menos tiempo en gestión</span>
              </div>
              <div className="h-px bg-white/15" />
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold">
                  <AnimatedCounter value={3} suffix="x" />
                </span>
                <span className="text-white/60 text-xs">más rápido en respuestas</span>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* ── Card 3: Módulo contable ── */}
        <BentoCard
          variants={item}
          className="bg-[#FAF9F7] border border-gray-200/80 p-6 sm:p-8 hover:shadow-xl hover:shadow-[#F44D7B]/8 hover:border-[#F44D7B]/20"
        >
          <IconBox className="bg-[#F44D7B]/10">
            <Receipt className="w-5 h-5 text-[#F44D7B]" />
          </IconBox>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Módulo contable
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            Facturas, cuotas, SEPA y balance en tiempo real. Todo integrado y sin
            cambiar de herramienta.
          </p>
          <div className="flex items-center gap-2 mt-auto">
            {["Facturas", "Cuotas", "SEPA"].map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-lg bg-white border border-gray-100 text-xs text-gray-600 transition-colors duration-200 group-hover:border-[#F44D7B]/20"
              >
                {t}
              </span>
            ))}
          </div>

          <HoverArrow />
        </BentoCard>

        {/* ── Card 4: Herramienta de juntas ── */}
        <BentoCard
          variants={item}
          className="bg-[#FAF9F7] border border-gray-200/80 p-6 sm:p-8 hover:shadow-xl hover:shadow-[#F44D7B]/8 hover:border-[#F44D7B]/20"
        >
          <IconBox className="bg-[#F44D7B]/10">
            <CalendarCheck className="w-5 h-5 text-[#F44D7B]" />
          </IconBox>
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            Herramienta de juntas
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            Convocatorias, actas y quórum sin papel. Prepara y gestiona las juntas
            de forma digital y eficiente.
          </p>
          <div className="flex items-center gap-2 mt-auto">
            {["Convocatorias", "Actas", "Quórum"].map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-lg bg-white border border-gray-100 text-xs text-gray-600 transition-colors duration-200 group-hover:border-[#F44D7B]/20"
              >
                {t}
              </span>
            ))}
          </div>

          <HoverArrow />
        </BentoCard>

        {/* ── Card 5: Comunicación ── */}
        <BentoCard
          variants={item}
          className="bg-gray-900 p-6 sm:p-8 text-white hover:shadow-xl hover:shadow-gray-900/25"
        >
          <IconBox className="bg-white/10">
            <MessageSquare className="w-5 h-5 text-white" />
          </IconBox>
          <h3 className="text-lg font-bold mb-2">
            Comunicación integrada
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            WhatsApp, email y portal de vecinos. Cada mensaje queda registrado
            y vinculado a su incidencia.
          </p>
          <div className="flex items-center gap-3 mt-auto pt-2">
            <div className="flex -space-x-2">
              {[
                "bg-green-500",
                "bg-blue-500",
                "bg-[#F44D7B]",
              ].map((color, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-8 h-8 rounded-full border-2 border-gray-900 flex items-center justify-center",
                    color
                  )}
                >
                  <span className="text-[10px] font-bold text-white">
                    {["WA", "EM", "PT"][i]}
                  </span>
                </div>
              ))}
            </div>
            <span className="text-xs text-gray-500">3 canales unificados</span>
          </div>
        </BentoCard>

        {/* ── Card 6: Bottom row (wide) ── */}
        <BentoCard
          variants={item}
          className="md:col-span-2 lg:col-span-3 bg-[#FAF9F7] border border-gray-200/80 p-6 sm:p-8 hover:shadow-xl hover:shadow-[#F44D7B]/8 hover:border-[#F44D7B]/20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Landmark,
                title: "Ficheros SEPA",
                desc: "Remesas Norma 34 validadas para el banco. Genera y envía sin errores.",
              },
              {
                icon: Shield,
                title: "Seguridad profesional",
                desc: "Cifrado de extremo a extremo. Tus datos y los de tus comunidades están protegidos.",
              },
              {
                icon: BarChart3,
                title: "Informes a medida",
                desc: "Reportes personalizados para cada comunidad. Exporta en PDF con un clic.",
              },
            ].map((feat) => (
              <div key={feat.title} className="flex items-start gap-4 group/item">
                <div className="w-10 h-10 rounded-xl bg-[#F44D7B]/10 flex items-center justify-center shrink-0 transition-transform duration-250 group-hover/item:scale-110">
                  <feat.icon className="w-5 h-5 text-[#F44D7B]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 mb-1">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </BentoCard>
      </motion.div>
    </section>
  )
}
