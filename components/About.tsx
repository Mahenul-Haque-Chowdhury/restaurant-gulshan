"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import chefImg from "@assets/generated_images/chef_plating_gourmet_food_for_about_section.png";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <span className="text-primary text-sm font-bold tracking-widest uppercase mb-4 block">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-foreground">
              Culinary Excellence <br />
              <span className="italic text-muted-foreground">Since 2012</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              At Gulshan Badda, we believe that dining is not just about sustenance, but about emotion. 
              Our kitchen, led by Executive Chef Antoine, combines traditional French techniques 
              with locally sourced, seasonal ingredients to create a menu that surprises and delights.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              Designed with warmth and elegance in mind, our space invites you to slow down 
              and savor the moment. Whether it's a celebration or an intimate dinner, 
              we strive to make every visit unforgettable.
            </p>
            
            <div className="flex gap-12 border-t border-border pt-8">
              <div>
                <span className="block text-3xl font-serif font-bold text-primary mb-1">12+</span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Years of Service</span>
              </div>
              <div>
                <span className="block text-3xl font-serif font-bold text-primary mb-1">3</span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Michelin Stars</span>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 relative"
          >
            <div className="aspect-4/3 relative overflow-hidden rounded-sm">
              <Image
                src={chefImg}
                alt="Chef Plating"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative Offset Border */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-primary/20 z-[-1] rounded-sm" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
