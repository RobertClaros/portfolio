"use client";

import MotionFade from "./animations/MotionFade";

export default function HeroSection() {
  return (
    <div className="z-10 text-center space-y-8 max-w-4xl">
      <MotionFade>
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          Robert Claros
        </h1>
      </MotionFade>

      <MotionFade delay={0.2}>
        <p className="text-xl md:text-2xl text-gray-400 font-light tracking-wide">
          Software Engineer
        </p>
      </MotionFade>
    </div>
  );
}
