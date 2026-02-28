"use client";

import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);

  // smooth progress values
  const progressRef = useRef(0);
  const targetRef = useRef(0);

  const [progress, setProgress] = useState(0);

  const stats = [
    { value: "58%", label: "Increase in pick up point use", at: 0.25 },
    { value: "23%", label: "Decreased in customer phone calls", at: 0.5 },
    { value: "27%", label: "Increase in pick up point use", at: 0.75 },
    { value: "40%", label: "Decreased in customer phone calls", at: 0.9 },
  ];

  useEffect(() => {
    const updateTarget = () => {
      if (!sectionRef.current) return;

      const start = sectionRef.current.offsetTop;
      const end = start + sectionRef.current.offsetHeight - window.innerHeight;

      let p = (window.scrollY - start) / (end - start);
      targetRef.current = Math.max(0, Math.min(1, p));
    };

    let rafId: number;

    const animate = () => {
      // smooth follow (lerp)
      progressRef.current += (targetRef.current - progressRef.current) * 0.08;

      const p = progressRef.current;
      setProgress(p);

      // 🚗 Car movement
      const carX = -20 + p * 140;
      const scale = 0.9 + p * 0.2;

      if (carRef.current) {
        carRef.current.style.transform = `translate3d(${carX}vw,0,0) scale(${scale})`;
      }

      // 🧩 Mask movement (reveal blanket)
      if (maskRef.current) {
        maskRef.current.style.transform = `translateX(${p * 100}%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    animate();
    window.addEventListener("scroll", updateTarget);
    updateTarget();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateTarget);
    };
  }, []);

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
            <h1
              className="font-light tracking-wider text-center
                 text-[clamp(2rem,8vw,6rem)]"
            >
              WELCOME ITZFIZZ
            </h1>
          </div>

          {/* MASK */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <div
              ref={maskRef}
              className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[80px] md:h-[120px] bg-white"
              style={{
                transform: `translateX(${progress * 100}%) translateY(-50%)`,
              }}
            />
          </div>

          {/* STATS */}
          {stats.map((stat, i) => {
            const visible = progress >= stat.at;

            const positions = [
              "top-[8vh] left-[5vw]",
              "top-[8vh] right-[5vw] text-right",
              "bottom-[8vh] left-[5vw]",
              "bottom-[8vh] right-[5vw] text-right",
            ];

            return (
              <div
                key={i}
                className={`absolute z-30 transition-all duration-700 ${positions[i]}`}
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible
                    ? "translateY(0)"
                    : i < 2
                      ? "translateY(-20px)"
                      : "translateY(20px)",
                  filter: visible ? "blur(0)" : "blur(6px)",
                }}
              >
                <div className="font-bold text-[clamp(1.8rem,5vw,3rem)]">
                  {stat.value}
                </div>

                <div
                  className="text-white/70 uppercase tracking-wider mt-2
                      text-[clamp(0.7rem,1.2vw,0.9rem)]
                      max-w-[140px] sm:max-w-[180px] md:max-w-[220px]"
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
          {/* CAR */}
          <div
            ref={carRef}
            className="absolute top-1/2 -translate-y-1/2 left-[-20vw] 
             w-[220px] sm:w-[280px] md:w-[420px] 
             z-40 will-change-transform"
          >
            <img src="/car.png" alt="Car" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </main>
  );
}
