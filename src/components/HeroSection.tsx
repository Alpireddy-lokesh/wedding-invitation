'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { weddingDetails, formatWeddingDate, formatWeddingTime } from '@/data/wedding';

const CalendarIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ClockIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const LocationIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export function HeroSection() {
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;

  return (
    <section
      id="hero"
      className={`relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-ivory pt-12 sm:pt-0`}
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-ivory via-champagne/40 to-ivory" />

        <div className="absolute top-8 left-8 floral-corner top-left sm:top-16 sm:left-16" />
        <div className="absolute top-8 right-8 floral-corner top-right sm:top-16 sm:right-16" />
        <div className="absolute bottom-8 left-8 floral-corner bottom-left sm:bottom-16 sm:left-16" />
        <div className="absolute bottom-8 right-8 floral-corner bottom-right sm:bottom-16 sm:right-16" />

        <div className="absolute top-1/4 left-1/4 w-24 h-24 sm:w-32 sm:h-32 border border-gold/10 rounded-full rotate-45" />
        <div className="absolute bottom-1/4 right-1/4 w-20 h-20 sm:w-24 sm:h-24 border border-gold/10 rounded-full rotate-12" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`relative z-10 w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-16 text-center`}
      >
        {/* Couple's Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className={`relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 mx-auto mb-6 sm:mb-8 rounded-full overflow-hidden image-frame`}
        >
          <Image
            src="/images/photo.jpg"
            alt={`${weddingDetails.bride.name} and ${weddingDetails.groom.name} - Wedding Photo`}
            fill
            width={288}
            height={288}
            className="object-cover"
            priority
            sizes="(max-width: 768px) 192px, (max-width: 1024px) 256px, 288px"
          />
          <div className="absolute inset-0 border-2 border-gold/20 rounded-full pointer-events-none" />
          <div className="absolute inset-2 border border-gold/10 rounded-full pointer-events-none" />
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="mb-4 sm:mb-6"
        >
          <h1
            id="hero-heading"
            className={`font-display md:text-5xl lg:text-6xl font-light text-maroon tracking-tight leading-tight mb-2 sm:mb-3`}
          >
            <span className="block">{weddingDetails.bride.name}</span>
            <span className="relative inline-flex items-center gap-4 my-2">
              <span className="w-12 h-px sm:w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
              <span className="text-gold text-xl sm:text-2xl" aria-hidden="true">&</span>
              <span className="w-12 h-px sm:w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />
            </span>
            <span className="block">{weddingDetails.groom.name}</span>
          </h1>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
          className="mb-6 sm:mb-8"
        >
          <p className="font-display text-xl sm:text-2xl font-light text-gold tracking-wider">
            Together Forever
          </p>
        </motion.div>

        {/* Date Time Location chips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6"
        >
          <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 bg-champagne/50 border border-gold/20 rounded-full">
            {CalendarIcon}
            <span className="font-medium text-sm sm:text-base">{`${formatWeddingDate(weddingDetails.weddingDate)}`}</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 bg-champagne/50 border border-gold/20 rounded-full">
            {ClockIcon}
            <span className="font-medium text-sm sm:text-base">{formatWeddingTime(weddingDetails.weddingTime)}</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 bg-champagne/50 border border-gold/20 rounded-full">
            {LocationIcon}
            <span className="font-medium text-xs sm:text-sm">{`${weddingDetails.venue.city}, ${weddingDetails.venue.state}`}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 1, ease: 'easeOut' }}
          className="my-8 sm:my-12"
        >
          <div className="gold-divider" />
        </motion.div>

        {/* Parents' names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2, ease: 'easeOut' }}
          className="text-xs sm:text-base text-brown/80 leading-relaxed px-2 sm:px-0"
        >
          <p className="font-medium">
            Daughter of {weddingDetails.bride.parents.father} & {weddingDetails.bride.parents.mother}
          </p>
          <p className="font-medium mt-1">
            Son of {weddingDetails.groom.parents.father} & {weddingDetails.groom.parents.mother}
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 1.5, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 text-gold/60"
          aria-hidden="true"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}

