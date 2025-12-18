"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Reservation() {
  return (
    <section id="reservation" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-secondary/30 p-8 md:p-12 border border-border rounded-sm relative z-10"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Book a Table</h2>
            <p className="text-muted-foreground">
              Reserve your spot for an unforgettable evening.
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium tracking-wide uppercase text-muted-foreground">Name</label>
                <Input placeholder="John Doe" className="bg-background border-border/60 focus:border-primary h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium tracking-wide uppercase text-muted-foreground">Phone</label>
                <Input placeholder="+1 (555) 000-0000" className="bg-background border-border/60 focus:border-primary h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium tracking-wide uppercase text-muted-foreground">Date</label>
                <Input type="date" className="bg-background border-border/60 focus:border-primary h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium tracking-wide uppercase text-muted-foreground">Guests</label>
                <Select>
                  <SelectTrigger className="bg-background border-border/60 focus:border-primary h-12">
                    <SelectValue placeholder="2 People" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 Person</SelectItem>
                    <SelectItem value="2">2 People</SelectItem>
                    <SelectItem value="3">3 People</SelectItem>
                    <SelectItem value="4">4 People</SelectItem>
                    <SelectItem value="5">5 People</SelectItem>
                    <SelectItem value="6">6+ People</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="pt-4">
              <Button className="w-full h-14 text-lg font-medium tracking-wide rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
                Confirm Reservation
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
