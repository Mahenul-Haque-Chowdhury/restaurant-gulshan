"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import gallery1 from "@assets/generated_images/wine_pouring_into_glass.png";
import gallery2 from "@assets/generated_images/restaurant_interior_detail.png";
import gallery3 from "@assets/generated_images/artisan_bread_basket.png";
import gallery4 from "@assets/generated_images/dessert_finishing_touch.png";

const images = [
  { src: gallery1, alt: "Wine Pouring", span: "col-span-1 md:col-span-1" },
  { src: gallery2, alt: "Interior Detail", span: "col-span-1 md:col-span-1" },
  { src: gallery3, alt: "Bread Basket", span: "col-span-1 md:col-span-1" },
  { src: gallery4, alt: "Dessert Finishing", span: "col-span-1 md:col-span-1" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-foreground text-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-white/60 text-sm font-bold tracking-widest uppercase mb-3 block">
            Atmosphere
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white">
            The Experience
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className={`${img.span} aspect-square relative overflow-hidden group rounded-sm`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif italic text-xl tracking-wider">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
