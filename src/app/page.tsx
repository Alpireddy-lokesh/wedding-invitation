'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { InvitationOpening } from '@/components/InvitationOpening';
import { HeroSection } from '@/components/HeroSection';
import { InvitationMessage } from '@/components/InvitationMessage';
import { Countdown } from '@/components/Countdown';
import { PhotoGallery } from '@/components/PhotoGallery';
import { WeddingEvents } from '@/components/WeddingEvents';
import { VenueSection } from '@/components/VenueSection';
import { ClosingSection } from '@/components/ClosingSection';
import { FooterSection } from '@/components/FooterSection';

export default function HomePage() {
  const [showOpening, setShowOpening] = useState(true);
  const [openingComplete, setOpeningComplete] = useState(false);

  // Handle opening animation completion
  const handleOpeningComplete = () => {
    setOpeningComplete(true);
    // Hide opening after transition
    setTimeout(() => {
      setShowOpening(false);
    }, 500);
  };

  // Preload critical images
  useEffect(() => {
    const images = [
      '/images/photo.jpg',
      '/images/photo2.jpg',
      '/images/photo3.jpg',
      '/images/photo4.jpg',
      '/images/photo5.jpg',
    ];
    images.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <>
      {/* Invitation Opening Animation */}
      <InvitationOpening
        isOpen={showOpening}
        onComplete={handleOpeningComplete}
      />

      {/* Main Wedding Website */}
      <AnimatePresence mode="wait">
        {openingComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            <HeroSection />
            <InvitationMessage />
            <Countdown />
            <PhotoGallery />
            <WeddingEvents />
            <VenueSection />
            <ClosingSection />
            <FooterSection />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}