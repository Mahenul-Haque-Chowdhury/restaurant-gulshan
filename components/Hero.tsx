"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import heroBg from "@assets/generated_images/elegant_dark_restaurant_interior_for_hero_background.png";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-175 flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
          className="relative w-full h-full"
        >
          <Image
            src={heroBg}
            alt="Elegant Restaurant Interior"
            fill
            priority
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block mb-4 text-sm md:text-base font-medium tracking-[0.2em] uppercase text-white/80"
        >
          Fine Dining Experience
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 tracking-tight"
        >
          Gulshan Badda
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-xl mx-auto text-lg md:text-xl text-white/90 mb-10 font-light leading-relaxed"
        >
          A symphony of flavors in a modern, elegant setting. Experience gastronomy reimagined.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            className="bg-white text-black hover:bg-white/90 rounded-none px-8 py-6 text-base tracking-wide font-medium min-w-40"
            onClick={() => document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" })}
          >
            View Menu
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white text-white bg-transparent hover:bg-white/10 hover:text-white rounded-none px-8 py-6 text-base tracking-wide font-medium min-w-40"
            onClick={() => document.querySelector("#reservation")?.scrollIntoView({ behavior: "smooth" })}
          >
            Reserve Table
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-linear-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}
