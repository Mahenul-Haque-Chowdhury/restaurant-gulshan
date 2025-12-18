"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-foreground text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          
          {/* Brand */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center md:items-start"
          >
            <h3 className="text-3xl font-serif font-bold mb-6">GULSHAN BADDA</h3>
            <p className="text-white/60 max-w-xs mb-6">
              Experience the art of fine dining in the heart of the city. 
              Modern gastronomy meeting timeless elegance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col items-center md:items-start"
          >
            <h4 className="text-lg font-serif font-medium mb-6 text-primary">Contact</h4>
            <p className="text-white/60 mb-2">Gulshan-Badda Link Road</p>
            <p className="text-white/60 mb-2">Dhaka, Bangladesh</p>
            <p className="text-white/60 mb-6">01700000000</p>
            <a href="mailto:gulshanbadda@gmail.com" className="text-white hover:text-primary transition-colors border-b border-white/20 pb-1">
              gulshanbadda@gmail.com
            </a>
          </motion.div>

          {/* Hours */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center md:items-start"
          >
            <h4 className="text-lg font-serif font-medium mb-6 text-primary">Opening Hours</h4>
            <div className="space-y-2 text-white/60">
              <p className="flex justify-between md:justify-start gap-8">
                <span className="w-24">Mon - Thu</span>
                <span>5:00 PM - 10:00 PM</span>
              </p>
              <p className="flex justify-between md:justify-start gap-8">
                <span className="w-24">Fri - Sat</span>
                <span>5:00 PM - 11:00 PM</span>
              </p>
              <p className="flex justify-between md:justify-start gap-8">
                <span className="w-24">Sunday</span>
                <span>5:00 PM - 9:30 PM</span>
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="border-t border-white/10 mt-16 pt-8 text-center text-white/40 text-sm"
        >
          <p>&copy; {new Date().getFullYear()} Gulshan Badda Restaurant. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
