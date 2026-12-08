'use client';

import { motion } from 'framer-motion';
import { weddingDetails } from '@/data/wedding';

export function FooterSection() {
  return (
    <footer className="relative py-6 sm:py-10 bg-champagne/60 border-t border-gold/20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="space-y-2 sm:space-y-3"
        >
          <p className="font-display text-sm sm:text-base font-medium text-maroon">
            {weddingDetails.bride.name} & {weddingDetails.groom.name}
          </p>
          <p className="text-[10px] sm:text-xs text-brown/60 tracking-widest uppercase font-medium">
            Wedding Celebration &bull; {new Date(weddingDetails.weddingDate).getFullYear()}
          </p>
          <p className="text-[10px] sm:text-xs text-brown/50">
            Made with love for our special day -Lokesh
          </p>
        </motion.div>
      </div>
    </footer>
  );
}