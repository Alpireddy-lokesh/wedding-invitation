'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import { weddingDetails } from '@/data/wedding';

interface InvitationOpeningProps {
  onComplete: () => void;
  isOpen: boolean;
}

const HeartIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const SparkleIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1l3 9m-9 9L6 6m8 8v-2m0 2v2m2-2h2m-2 0h-2m-7-1 2 2m4-4-2-2m10 11-3-9m-9 9-3-9M12 3v18M3 12h18" />
  </svg>
);

export function InvitationOpening({ onComplete, isOpen }: InvitationOpeningProps) {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
  }, []);

  const handleOpen = useCallback(() => {
    setEnvelopeOpened(true);
    setShowParticles(true);

    setTimeout(() => {
      onComplete();
    }, prefersReducedMotion ? 100 : 1000);
  }, [onComplete, prefersReducedMotion]);

  if (!isOpen) return null;

  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.5 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-ivory overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Wedding invitation opening animation"
      >
        {/* Background decorative elements */}
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-b from-ivory via-champagne/40 to-ivory" />
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/images/photo.jpg"
              alt={`${weddingDetails.bride.name} & ${weddingDetails.groom.name}`}
              fill
              className="object-cover opacity-40 sm:opacity-30"
              sizes="100vw"
              priority
              loading="eager"
            />
          </div>
          <div className="absolute top-6 left-6 floral-corner top-left sm:top-10 sm:left-10" />
          <div className="absolute top-6 right-6 floral-corner top-right sm:top-10 sm:right-10" />
          <div className="absolute bottom-6 left-6 floral-corner bottom-left sm:bottom-10 sm:left-10" />
          <div className="absolute bottom-6 right-6 floral-corner bottom-right sm:bottom-10 sm:right-10" />
        </div>

        {/* Main Invitation Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.8, delay: 0.2, ease: 'easeOut' }}
          className={`relative z-10 w-full max-w-xs sm:max-w-md px-4 sm:px-6 py-6 sm:py-8 flex items-center justify-center ${isMobile ? 'h-full' : ''}`}
          aria-hidden="true"
        >
          {/* Ornamental inner frame */}
          <div className="relative w-full h-full flex flex-col items-center justify-center">
            <div className="absolute inset-0 border border-gold/40 rounded-2xl sm:rounded-xl pointer-events-none" />
            <div className="absolute inset-3 border border-gold/20 rounded-xl sm:rounded-lg pointer-events-none" />

            {/* Couple photo in circle at top */}
            <div className="relative mb-4 sm:mb-6 z-10">
              <div className="w-32 sm:w-40 h-32 sm:h-40 rounded-full border-4 border-gold/40 shadow-xl overflow-hidden bg-champagne/30">
                <Image
                  src="/images/photo.jpg"
                  alt={`${weddingDetails.bride.name} & ${weddingDetails.groom.name}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 128px, 160px"
                  priority
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-gold border-2 border-ivory flex items-center justify-center shadow-lg">
                <span className="text-[10px] sm:text-xs font-bold text-ivory">&</span>
              </div>
            </div>

            {/* Top decorative heart */}
            <div className="mb-6 sm:mb-8 z-10">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 1, delay: 0.7, ease: 'easeOut' }}
                className="w-12 sm:w-14 h-12 sm:h-14 rounded-full border-2 border-gold/30 flex items-center justify-center bg-ivory/90 backdrop-blur-sm shadow-lg"
              >
                {HeartIcon}
              </motion.div>
            </div>

            {/* Envelope */}
            <motion.div
              animate={envelopeOpened ? { rotateX: -180 } : { rotateX: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 1, ease: 'easeInOut' }}
              style={{ transformOrigin: 'bottom center' }}
              className="relative perspective-1000 z-10"
              onClick={!envelopeOpened ? handleOpen : undefined}
              role="button"
              tabIndex={0}
              aria-label="Open wedding invitation"
              onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !envelopeOpened) handleOpen(); }}
            >
              {/* Envelope Back */}
              <div className={`relative w-full aspect-[4/3] max-h-[280px] sm:max-h-[360px] bg-gradient-to-br from-champagne to-ivory border border-gold/40 rounded-xl shadow-2xl overflow-hidden z-20`}>
                {/* Envelope flap */}
                <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-ivory to-champagne border-b border-gold/20 clip-path-[polygon(0_0,100%_0,50%_100%,0_100%)]" />
                {/* Envelope body */}
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-ivory to-champagne" />

                {/* Gold seal on envelope */}
                <motion.div
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.8, delay: 0.6, ease: 'easeOut' }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 sm:w-20 h-16 sm:h-20 rounded-full border-2 border-gold flex items-center justify-center bg-ivory/95 backdrop-blur shadow-lg z-30"
                  aria-hidden="true"
                >
                  <span className="font-display text-sm sm:text-lg font-bold text-gold z-10">
                    {weddingDetails.bride.name.charAt(0)}&{weddingDetails.groom.name.charAt(0)}
                  </span>
                </motion.div>

                <div className="absolute inset-4 border border-gold/10 rounded-lg pointer-events-none z-10" />
              </div>

              {/* Front of invitation card (revealed when opened) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, rotateX: 180 }}
                animate={envelopeOpened ? { opacity: 1, scale: 1, rotateX: 0 } : { opacity: 0, scale: 0.95, rotateX: 180 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.8, delay: 0.5, ease: 'easeOut' }}
                className="absolute inset-0 w-full aspect-[4/3] max-h-[280px] sm:max-h-[360px] bg-gradient-to-br from-ivory to-champagne border border-gold/40 rounded-xl shadow-2xl overflow-hidden backface-hidden z-10"
                style={{ transformStyle: 'preserve-3d' }}
                aria-hidden="true"
              >
                <div className="absolute inset-4 border border-gold/20 rounded-lg pointer-events-none z-10" />
                <div className="absolute inset-6 flex flex-col items-center justify-center text-center p-2 sm:p-3 z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.6, delay: 1, ease: 'easeOut' }}
                    className="text-gold text-sm sm:text-2xl font-display font-light mb-2 sm:mb-3"
                  >
                    You Are Cordially Invited
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.6, delay: 1.2, ease: 'easeOut' }}
                    className="w-12 sm:w-14 h-12 sm:h-14 rounded-full border-2 border-gold flex items-center justify-center mx-auto mb-2 sm:mb-3 bg-ivory/90"
                  >
                    {HeartIcon}
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.6, delay: 1.4, ease: 'easeOut' }}
                    className="font-display text-sm sm:text-lg font-medium text-maroon leading-tight"
                  >
                    {weddingDetails.bride.name} & {weddingDetails.groom.name}
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.6, delay: 1.6, ease: 'easeOut' }}
                    className="text-gold text-xs sm:text-sm font-medium tracking-wider mt-1"
                  >
                    Wednesday, 16 December 2026
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Diya at bottom */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.8, delay: 1.8, ease: 'easeOut' }}
              className="flex flex-col items-center mt-4 sm:mt-6 z-10"
              aria-hidden="true"
            >
              <div className="relative">
                <div className="w-10 sm:w-14 h-1.5 sm:h-3 bg-gradient-to-r from-gold via-gold/60 to-gold rounded-b-xl relative">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 sm:w-7 h-0.5 sm:h-1 bg-gradient-to-r from-gold/60 to-gold rounded-b-full" />
                </div>
                <motion.div
                  animate={{
                    scale: [1, 1.05, 1],
                    y: [0, -3, 0],
                    rotate: [-2, 2, -2],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 w-2 sm:w-3 h-5 sm:h-7 bg-gradient-to-t from-gold via-gold/80 to-transparent rounded-full filter drop-shadow-[0_0_6px_#C5A46D]"
                  style={{ transformOrigin: 'bottom center' }}
                />
              </div>
              <p className="text-gold/60 text-xs sm:text-sm tracking-widest mt-1 sm:mt-2 font-medium">Shubh Vivah</p>
            </motion.div>
          </div>
        </motion.div>

        {/* OPEN INVITATION button overlay */}
        {!envelopeOpened && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.4, delay: 2.2 }}
            className={`absolute z-40 flex items-center ${isMobile ? 'bottom-4 left-1/2 -translate-x-1/2' : 'bottom-12 left-1/2 -translate-x-1/2'}`}
          >
            <motion.button
              onClick={handleOpen}
              className="btn-primary px-6 sm:px-10 py-3 sm:py-4 text-sm sm:text-base whitespace-nowrap shadow-xl shadow-gold/30 bg-ivory/90 backdrop-blur-sm border-gold/50"
              aria-label="Open the wedding invitation"
            >
              <span className="flex items-center gap-2 sm:gap-3">
                {SparkleIcon}
                OPEN INVITATION
                {SparkleIcon}
              </span>
            </motion.button>
          </motion.div>
        )}

        {/* Transition to main site */}
        <AnimatePresence mode="wait">
          {envelopeOpened && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.5, delay: 0.3 }}
              className="absolute inset-0 bg-ivory z-50 flex items-center justify-center"
              aria-hidden="true"
            >
              <motion.div
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: prefersReducedMotion ? 0.01 : 0.6, ease: 'easeOut' }}
                className="flex flex-col items-center gap-3 sm:gap-4"
              >
                <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-full border-2 border-gold flex items-center justify-center bg-ivory">
                  {HeartIcon}
                </div>
                <p className={`font-display text-lg sm:text-xl text-maroon`}>Welcome</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}