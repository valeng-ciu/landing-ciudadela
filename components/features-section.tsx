"use client"

import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  Users,
  Mail,
  ClipboardList,
  Receipt,
  CalendarCheck,
  Landmark,
} from "lucide-react"

/* ──────────────── Highlight helper ──────────────── */
const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) => (
  <span
    className={cn(
      "font-bold bg-[#F44D7B]/10 text-[#F44D7B] px-1 py-0.5 rounded",
      className
    )}
  >
    {children}
  </span>
)

/* ──────────────── Card‑Stack data ──────────────── */
type Card = {
  id: number
  name: string
  designation: string
  content: React.ReactNode
}

const TESTIMONIAL_CARDS: Card[] = [
  {
    id: 0,
    name: "María López",
    designation: "Administradora de fincas, Madrid",
    content: (
      <p>
        Con <Highlight>Ciudadela</Highlight> gestiono todas las incidencias desde
        un solo panel. Antes perdía horas entre correos y llamadas,{" "}
        <Highlight>ahora todo está centralizado</Highlight>.
      </p>
    ),
  },
  {
    id: 1,
    name: "Javier Martín",
    designation: "Director de despacho, Barcelona",
    content: (
      <p>
        La <Highlight>comunicación con proveedores</Highlight> se simplificó
        enormemente. Asignamos responsables y hacemos seguimiento sin salir de la
        plataforma.
      </p>
    ),
  },
  {
    id: 2,
    name: "Ana Rodríguez",
    designation: "Administradora colegiada, Valencia",
    content: (
      <p>
        El <Highlight>historial por comunidad</Highlight> nos da trazabilidad
        completa. Los vecinos están informados en cada paso y{" "}
        <Highlight>las incidencias se resuelven más rápido</Highlight>.
      </p>
    ),
  },
]

/* ──────────────── Despacho feature list ──────────────── */
const despachoFeatures = [
  {
    icon: Receipt,
    name: "Módulo contable",
    desc: "Facturas, cuotas, SEPA y balance en tiempo real",
  },
  {
    icon: CalendarCheck,
    name: "Herramienta de juntas",
    desc: "Convocatorias, actas y quórum sin papel",
  },
  {
    icon: Landmark,
    name: "Ficheros SEPA",
    desc: "Remesas Norma 34 validadas para el banco",
  },
]


/* ──────────────── Card Stack component ──────────────── */
const CardStack = ({
  items,
  offset = 10,
  scaleFactor = 0.06,
}: {
  items: Card[]
  offset?: number
  scaleFactor?: number
}) => {
  const [cards, setCards] = useState<Card[]>(items)

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const copy = [...prev]
        copy.unshift(copy.pop()!)
        return copy
      })
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative mx-auto h-52 w-full max-w-md my-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          className="absolute bg-white h-52 w-full max-w-md rounded-2xl p-5 shadow-xl border border-gray-100 flex flex-col justify-between"
          style={{ transformOrigin: "top center" }}
          animate={{
            top: index * -offset,
            scale: 1 - index * scaleFactor,
            zIndex: cards.length - index,
          }}
        >
          <div className="text-sm text-gray-600 leading-relaxed">
            {card.content}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{card.name}</p>
            <p className="text-xs text-gray-400">{card.designation}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

/* ──────────────── Main Section ──────────────── */
export function FeaturesSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      {/* ── Two‑column grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Incidencias centralizadas */}
        <div className="flex flex-col items-start justify-center border border-gray-200 rounded-tl-3xl rounded-bl-3xl lg:rounded-bl-3xl p-6 sm:p-8 lg:p-10 bg-[#FAF9F7]">
          {/* Card Stack */}
          <div className="relative w-full mb-6">
            <div className="absolute inset-x-0 -bottom-2 h-20 bg-gradient-to-t from-[#FAF9F7] to-transparent z-10" />
            <CardStack items={TESTIMONIAL_CARDS} />
          </div>

          {/* Content */}
          <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">
            Incidencias centralizadas
          </h3>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-6">
            Todas las incidencias de tus comunidades en un solo panel. Asigna
            responsables, comunica con proveedores y mantén al vecino informado
            en cada paso — sin emails sueltos ni llamadas perdidas.
          </p>

          {/* Feature mini‑cards */}
          <div className="space-y-3 w-full">
            {[
              {
                icon: Users,
                title: "Asignación a proveedores",
                desc: "Vincula cada incidencia al proveedor responsable",
              },
              {
                icon: Mail,
                title: "Comunicación integrada",
                desc: "Notifica al vecino sin salir de la plataforma",
              },
              {
                icon: ClipboardList,
                title: "Historial por comunidad",
                desc: "Trazabilidad completa de cada caso",
              },
            ].map((feat) => (
              <div
                key={feat.title}
                className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F44D7B]/10 flex items-center justify-center shrink-0">
                  <feat.icon className="w-5 h-5 text-[#F44D7B]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {feat.title}
                  </p>
                  <p className="text-xs text-gray-500">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Todo lo que gestiona tu despacho */}
        <div className="flex flex-col items-start justify-start border border-gray-200 border-l-0 rounded-tr-3xl rounded-br-3xl p-6 sm:p-8 lg:p-10 bg-[#FAF9F7]">
          <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-2">
            Todo lo que gestiona tu despacho, unificado
          </h3>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed mb-8">
            Contabilidad, incidencias, juntas y proveedores en una sola
            plataforma. Sin cambiar de herramienta, sin perder contexto.
          </p>

          {/* Feature list with border glow */}
          <div className="w-full mt-auto rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 space-y-3">
            {despachoFeatures.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-9 h-9 rounded-lg bg-[#F44D7B]/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-4.5 h-4.5 text-[#F44D7B]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}
