"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import dish1 from "@assets/generated_images/gourmet_steak_dish.png";
import dish2 from "@assets/generated_images/artistic_truffle_pasta_dish.png";
import dish3 from "@assets/generated_images/seared_scallops_appetizer.png";

const featured = [
  {
    id: 1,
    name: "Filet Mignon",
    description: "Prime cut beef, truffle reduction, seasonal root vegetables.",
    price: "$48",
    image: dish1
  },
  {
    id: 2,
    name: "Truffle Tagliatelle",
    description: "Handmade pasta, fresh black truffles, aged parmesan cream.",
    price: "$36",
    image: dish2
  },
  {
    id: 3,
    name: "Seared Scallops",
    description: "Hokkaido scallops, cauliflower purée, caviar garnish.",
    price: "$42",
    image: dish3
  }
];

export default function FeaturedDishes() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-3 block">
              Chef's Selection
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">
              Signature Dishes
            </h2>
          </div>
          <div className="hidden md:block w-32 h-px bg-border mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featured.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="aspect-square overflow-hidden mb-6 rounded-sm relative">
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-2xl font-serif font-medium">{dish.name}</h3>
                <span className="text-lg font-serif text-primary">{dish.price}</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {dish.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
