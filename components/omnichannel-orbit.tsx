"use client"

import Image from "next/image"

const integrationIcons = [
  { src: "/logo-gmail.png", alt: "Gmail" },
  { src: "/logo-outlook.png", alt: "Outlook" },
  { src: "/logo-whatsapp.svg", alt: "WhatsApp" },
  { src: "/logo-drive.png", alt: "Google Drive" },
  { src: "/logo-phone.png", alt: "Llamadas" },
]

export function OmnichannelOrbit() {
  // Split icons across orbits: 3 inner, 2 outer
  const orbitIcons = [
    integrationIcons.slice(0, 3),
    integrationIcons.slice(3, 5),
  ]

  return (
    <section className="relative w-full py-24 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row items-center lg:items-center min-h-[28rem]">
        {/* Left side: Heading and Text */}
        <div className="w-full lg:w-1/2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F44D7B]/10 text-[#F44D7B] text-sm font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F44D7B]" />
            Centro de mando
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5 text-gray-900 tracking-tight leading-[1.15]">
            Tu centro de mando{" "}
            <span className="text-[#F44D7B]">omnicanal</span>
          </h2>
          <p className="text-gray-500 mb-8 max-w-lg text-base sm:text-lg leading-relaxed">
            Olvida el caos de saltar entre aplicaciones. En Ciudadela, unificamos
            tus correos, llamadas, WhatsApp y la gestión de proveedores en una
            sola interfaz diseñada para la acción. Todo lo que necesitas para
            operar está aquí, conectado y en tiempo real.
          </p>
        </div>

        {/* Right side: Half-orbit anchored to the right edge */}
        <div className="hidden lg:block absolute top-1/2 -right-[22rem] -translate-y-1/2">
          <div
            className="relative flex items-center justify-center"
            style={{ width: "50rem", height: "50rem" }}
          >
            {/* Center Circle - Ciudadela Logo (positioned at center of the full circle) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-white shadow-xl border border-gray-100 flex items-center justify-center z-10">
              <Image
                src="/logo-ciudadela.png"
                alt="Ciudadela"
                width={56}
                height={56}
                className="object-contain w-14 h-14"
              />
            </div>

            {/* Pulsing rings behind logo */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-[#F44D7B]/15 animate-[pulse-ring_3s_ease-in-out_infinite]" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 rounded-full border border-[#F44D7B]/10 animate-[pulse-ring_4s_ease-in-out_infinite_0.5s]" />

            {/* Generate Orbits */}
            {orbitIcons.map((icons, orbitIdx) => {
              const sizeRem = 22 + 12 * orbitIdx // 22rem, 34rem
              const duration = 25 + orbitIdx * 15 // 25s, 40s
              const direction = orbitIdx % 2 === 0 ? "normal" : "reverse"
              const angleStep = (2 * Math.PI) / icons.length

              return (
                <div
                  key={orbitIdx}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-gray-200"
                  style={{
                    width: `${sizeRem}rem`,
                    height: `${sizeRem}rem`,
                    animation: `orbit-spin ${duration}s linear infinite ${direction}`,
                  }}
                >
                  {icons.map((icon, iconIdx) => {
                    const angle = iconIdx * angleStep - Math.PI / 2
                    const x = 50 + 50 * Math.cos(angle)
                    const y = 50 + 50 * Math.sin(angle)

                    return (
                      <div
                        key={iconIdx}
                        className="absolute bg-white rounded-2xl p-2.5 shadow-lg border border-gray-100"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: "translate(-50%, -50%)",
                          animation: `orbit-counter-spin ${duration}s linear infinite ${direction === "normal" ? "reverse" : "normal"}`,
                        }}
                      >
                        <Image
                          src={icon.src}
                          alt={icon.alt}
                          width={40}
                          height={40}
                          className="w-10 h-10 min-w-[2.5rem] object-contain"
                        />
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile: simplified orbit view */}
        <div className="lg:hidden relative w-full h-[20rem] mt-12 flex items-center justify-center overflow-hidden">
          <div className="relative w-[28rem] h-[28rem] flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-white shadow-xl border border-gray-100 flex items-center justify-center z-10">
              <Image
                src="/logo-ciudadela.png"
                alt="Ciudadela"
                width={48}
                height={48}
                className="object-contain w-12 h-12"
              />
            </div>
            <div className="absolute w-28 h-28 rounded-full border border-[#F44D7B]/15 animate-[pulse-ring_3s_ease-in-out_infinite]" />
            {orbitIcons.map((icons, orbitIdx) => {
              const sizeRem = 14 + 8 * orbitIdx
              const duration = 25 + orbitIdx * 15
              const direction = orbitIdx % 2 === 0 ? "normal" : "reverse"
              const angleStep = (2 * Math.PI) / icons.length

              return (
                <div
                  key={orbitIdx}
                  className="absolute rounded-full border border-dashed border-gray-200"
                  style={{
                    width: `${sizeRem}rem`,
                    height: `${sizeRem}rem`,
                    animation: `orbit-spin ${duration}s linear infinite ${direction}`,
                  }}
                >
                  {icons.map((icon, iconIdx) => {
                    const angle = iconIdx * angleStep - Math.PI / 2
                    const x = 50 + 50 * Math.cos(angle)
                    const y = 50 + 50 * Math.sin(angle)

                    return (
                      <div
                        key={iconIdx}
                        className="absolute bg-white rounded-2xl p-2 shadow-lg border border-gray-100"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: "translate(-50%, -50%)",
                          animation: `orbit-counter-spin ${duration}s linear infinite ${direction === "normal" ? "reverse" : "normal"}`,
                        }}
                      >
                        <Image
                          src={icon.src}
                          alt={icon.alt}
                          width={32}
                          height={32}
                          className="w-8 h-8 min-w-[2rem] object-contain"
                        />
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
