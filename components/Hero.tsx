'use client'

import { useEffect, useRef, useState } from 'react'

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const carRef = useRef<HTMLDivElement>(null)
  const maskRef = useRef<HTMLDivElement>(null)

  // smooth progress values
  const progressRef = useRef(0)
  const targetRef = useRef(0)

  const [progress, setProgress] = useState(0)

  const stats = [
    { value: '58%', label: 'Increase in pick up point use', at: 0.25 },
    { value: '23%', label: 'Decreased in customer phone calls', at: 0.5 },
    { value: '27%', label: 'Increase in pick up point use', at: 0.75 },
    { value: '40%', label: 'Decreased in customer phone calls', at: 0.9 }
  ]

  useEffect(() => {
    const updateTarget = () => {
      if (!sectionRef.current) return

      const start = sectionRef.current.offsetTop
      const end =
        start + sectionRef.current.offsetHeight - window.innerHeight

      let p = (window.scrollY - start) / (end - start)
      targetRef.current = Math.max(0, Math.min(1, p))
    }

    let rafId: number

    const animate = () => {
      // smooth follow (lerp)
      progressRef.current +=
        (targetRef.current - progressRef.current) * 0.08

      const p = progressRef.current
      setProgress(p)

      // 🚗 Car movement
      const carX = -20 + p * 140
      const scale = 0.9 + p * 0.2

      if (carRef.current) {
        carRef.current.style.transform =
          `translate3d(${carX}vw,0,0) scale(${scale})`
      }

      // 🧩 Mask movement (reveal blanket)
      if (maskRef.current) {
        maskRef.current.style.transform =
          `translateX(${p * 100}%)`
      }

      rafId = requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener('scroll', updateTarget)
    updateTarget()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateTarget)
    }
  }, [])

  return (
    <main className="bg-black text-white">
      {/* Scroll space */}
      <div ref={sectionRef} className="h-[400vh] relative">

        {/* Sticky scene */}
        <div className="sticky top-0 h-screen overflow-hidden">

          {/* Background */}
          <div className="absolute inset-0 bg-black" />

          {/* STATIC TEXT */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-light tracking-wider">
              WELCOME  ITZFIZZ
            </h1>
          </div>

          {/* MOVING MASK (blanket) */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <div
              ref={maskRef}
              className="absolute inset-y-0 left-0 w-full bg-white h-32 top-77"
              style={{ transform: 'translateX(0%)' }}
            />
          </div>

          {/* STATS */}
          {stats.map((stat, i) => {
            const visible = progress >= stat.at

            const positions = [
              'top-16 left-16',
              'top-16 right-16 text-right',
              'bottom-16 left-16',
              'bottom-16 right-16 text-right'
            ]

            return (
              <div
                key={i}
                className={`absolute z-30 transition-all duration-700 ${positions[i]}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible
                    ? 'translateY(0)'
                    : i < 2
                    ? 'translateY(-20px)'
                    : 'translateY(20px)',
                  filter: visible ? 'blur(0)' : 'blur(6px)'
                }}
              >
                <div className="text-5xl font-bold">{stat.value}</div>
                <div className="text-white/70 text-sm uppercase tracking-wider mt-1 max-w-[200px]">
                  {stat.label}
                </div>
              </div>
            )
          })}

          {/* CAR */}
          <div
            ref={carRef}
            className="absolute bottom-74 left-[-17vw] w-[280px] md:w-[420px] z-40 will-change-transform"
          >
            <img src="/car.png" alt="Car" className="w-full h-auto" />
          </div>

        </div>
      </div>
    </main>
  )
}