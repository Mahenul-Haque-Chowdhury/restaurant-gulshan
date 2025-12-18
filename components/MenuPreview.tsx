"use client";

import { motion } from "framer-motion";
import { Utensils, Wine, Coffee, Fish } from "lucide-react";

const categories = [
  {
    id: 1,
    title: "Starters",
    description: "Light bites to awaken your palate.",
    icon: Fish,
    items: ["Seared Scallops", "Beef Tartare", "Truffle Arancini"]
  },
  {
    id: 2,
    title: "Mains",
    description: "Hearty, sophisticated entrees.",
    icon: Utensils,
    items: ["Filet Mignon", "Pan-Seared Duck", "Wild Mushroom Risotto"]
  },
  {
    id: 3,
    title: "Desserts",
    description: "Sweet endings to a perfect meal.",
    icon: Coffee,
    items: ["Dark Chocolate Fondant", "Lemon Basil Tart", "Artisan Cheese"]
  },
  {
    id: 4,
    title: "Drinks",
    description: "Curated wines and craft cocktails.",
    icon: Wine,
    items: ["Signature Old Fashioned", "Vintage Bordeaux", "Craft Mocktails"]
  }
];

export default function MenuPreview() {
  return (
    <section id="menu" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-bold tracking-widest uppercase mb-3 block">
            Discover
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">
            Our Menu
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group bg-background p-8 border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg rounded-sm"
            >
              <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                <category.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">{category.title}</h3>
              <p className="text-muted-foreground text-sm mb-6">{category.description}</p>
              
              <ul className="space-y-2 mb-6">
                {category.items.map((item, i) => (
                  <li key={i} className="text-sm font-medium text-foreground/80 border-b border-border/40 pb-2 last:border-0 last:pb-0">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
