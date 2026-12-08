'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const XIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const ChevronLeftIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="15" y1="18" x2="9" y2="12" />
    <line x1="15" y1="6" x2="9" y2="12" />
  </svg>
);

const ChevronRightIcon = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="9" y1="18" x2="15" y2="12" />
    <line x1="9" y1="6" x2="15" y2="12" />
  </svg>
);

const ExpandIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);

const galleryImages = [
  { src: '/images/photo.jpg', alt: 'Wedding photo 1' },
  { src: '/images/photo2.jpg', alt: 'Wedding photo 2' },
  { src: '/images/photo3.jpg', alt: 'Wedding photo 3' },
  { src: '/images/photo4.jpg', alt: 'Wedding photo 4' },
  { src: '/images/photo5.jpg', alt: 'Wedding photo 5' },
];

export function PhotoGallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setIsLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setSelectedIndex(null);
    document.body.style.overflow = '';
  };

  const navigateLightbox = (direction: number) => {
    if (selectedIndex === null) return;
    const newIndex = (selectedIndex + direction + galleryImages.length) % galleryImages.length;
    setSelectedIndex(newIndex);
  };

  return (
    <>
      <section
        id="gallery"
        className="relative py-12 sm:py-20 lg:py-32 bg-champagne/50"
        aria-labelledby="gallery-heading"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute top-8 left-8 floral-corner top-left sm:top-16 sm:left-16" />
          <div className="absolute top-8 right-8 floral-corner top-right sm:top-16 sm:right-16" />
          <div className="absolute bottom-8 left-8 floral-corner bottom-left sm:bottom-16 sm:left-16" />
          <div className="absolute bottom-8 right-8 floral-corner bottom-right sm:bottom-16 sm:right-16" />
        </div>

        <div className="relative section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center mb-8 sm:mb-12"
          >
            <h2
              id="gallery-heading"
              className="font-display text-2xl sm:text-3xl font-medium text-maroon mb-4"
            >
              Our Memories
            </h2>
            <div className="gold-divider-short mb-4" />
            <p className="mt-4 text-brown max-w-xl mx-auto text-sm sm:text-base">
              Cherished moments from our journey together
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          >
            {galleryImages.map((image, index) => (
              <GalleryItem
                key={index}
                image={image}
                index={index}
                onClick={() => openLightbox(index)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {isLightboxOpen && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <motion.button
              onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              aria-label="Previous image"
              aria-hidden={galleryImages.length <= 1}
            >
              {ChevronLeftIcon}
            </motion.button>

            <motion.button
              onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              aria-label="Next image"
              aria-hidden={galleryImages.length <= 1}
            >
              {ChevronRightIcon}
            </motion.button>

            <motion.button
              onClick={closeLightbox}
              className="absolute top-2 sm:top-4 right-2 sm:right-4 w-9 sm:w-11 h-9 sm:h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              aria-label="Close lightbox"
            >
              {XIcon}
            </motion.button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[selectedIndex].src}
                alt={galleryImages[selectedIndex].alt}
                fill
                width={1200}
                height={900}
                className="object-contain rounded-xl"
                sizes="90vw"
                priority
              />
              <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 text-center text-white/80 text-xs sm:text-sm">
                {selectedIndex + 1} / {galleryImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function GalleryItem({
  image,
  index,
  onClick,
}: {
  image: { src: string; alt: string };
  index: number;
  onClick: () => void;
}) {
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;

  return (
    <motion.article
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      initial={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative aspect-[4/5] sm:aspect-[3/4] cursor-pointer`}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
      tabIndex={0}
      role="button"
      aria-label={`View ${image.alt}`}
    >
      <div className="relative w-full h-full overflow-hidden rounded-xl sm:rounded-2xl image-frame">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover transition-all duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 border-2 border-gold/20 rounded-xl sm:rounded-2xl pointer-events-none" />
        <div className="absolute inset-2 border border-gold/10 rounded-xl sm:rounded-xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-black/20 flex items-center justify-center rounded-xl sm:rounded-2xl transition-opacity duration-300"
        >
          <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl`}>
            {ExpandIcon}
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}