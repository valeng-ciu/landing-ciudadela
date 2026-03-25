"use client"

import React from "react"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const testimonials = [
  {
    text: "Desde que usamos Ciudadela, el tiempo de gestión de incidencias se redujo un 60%. La IA clasifica y asigna automáticamente, es como tener un asistente que nunca descansa.",
    name: "María López",
    role: "Administradora de fincas, Madrid",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    text: "Antes tardábamos días en responder a los vecinos. Ahora la IA redacta borradores de respuesta y nosotros solo aprobamos. El tiempo de respuesta bajó a menos de 2 horas.",
    name: "Javier Martín",
    role: "Director de despacho, Barcelona",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    text: "La automatización de las remesas SEPA nos ahorra 3 días al mes. Lo que antes era un infierno de Excel ahora se genera con un clic.",
    name: "Ana Rodríguez",
    role: "Administradora colegiada, Valencia",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    text: "Implementamos Ciudadela en una semana. Sin formación, sin consultores. Mi equipo lo adoptó el primer día porque es increíblemente intuitivo.",
    name: "Carlos Vega",
    role: "Gerente de administración, Sevilla",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    text: "La IA detecta patrones en las incidencias y nos sugiere mantenimientos preventivos. Hemos reducido las urgencias un 35% este trimestre.",
    name: "Laura Sánchez",
    role: "Directora de operaciones, Bilbao",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    text: "Gestiono 42 comunidades yo sola gracias a Ciudadela. La automatización de actas y convocatorias me libera horas cada semana.",
    name: "Patricia Gómez",
    role: "Administradora independiente, Málaga",
    image: "https://randomuser.me/api/portraits/women/50.jpg",
  },
  {
    text: "El resumen automático con IA después de cada junta es brillante. Los vecinos reciben el acta en minutos, no en semanas.",
    name: "Miguel Torres",
    role: "Presidente de comunidad, Zaragoza",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    text: "Pasamos de 4 herramientas distintas a solo Ciudadela. La curva de aprendizaje fue cero. Todo está donde esperas que esté.",
    name: "Elena Ruiz",
    role: "Responsable de administración, Alicante",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
  },
  {
    text: "La IA nos sugiere respuestas a los vecinos basándose en el historial. Mis administradores atienden el doble de casos en la mitad de tiempo.",
    name: "Roberto Díaz",
    role: "CEO de grupo inmobiliario, Valencia",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
]

const col1 = testimonials.slice(0, 3)
const col2 = testimonials.slice(3, 6)
const col3 = testimonials.slice(6, 9)

function TestimonialsColumn({
  className,
  testimonials,
  duration = 10,
}: {
  className?: string
  testimonials: typeof col1
  duration?: number
}) {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].map((_, index) => (
          <React.Fragment key={index}>
            {testimonials.map(({ text, image, name, role }, i) => (
              <div
                className="p-6 rounded-2xl border border-gray-200/80 bg-white shadow-sm hover:shadow-md hover:shadow-[#F44D7B]/5 transition-shadow duration-300 max-w-xs w-full"
                key={i}
              >
                <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-gray-100">
                  <img
                    width={40}
                    height={40}
                    src={image}
                    alt={name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-gray-900 leading-5">
                      {name}
                    </span>
                    <span className="text-xs text-gray-400 leading-5">
                      {role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  )
}

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-16 lg:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase text-[#F44D7B] bg-[#F44D7B]/8 rounded-full mb-4">
            Clientes
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4">
            Lo que dicen nuestros{" "}
            <span className="text-[#F44D7B]">clientes</span>
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            Administradores de fincas de toda España ya ahorran horas cada semana
            con Ciudadela.
          </p>
        </motion.div>
      </div>

      {/* Scrolling columns */}
      <div className="flex justify-center gap-6 max-h-[600px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]">
        <TestimonialsColumn
          testimonials={col1}
          duration={15}
          className="hidden md:block"
        />
        <TestimonialsColumn testimonials={col2} duration={19} />
        <TestimonialsColumn
          testimonials={col3}
          duration={17}
          className="hidden lg:block"
        />
      </div>
    </section>
  )
}
