'use client';

import { motion } from 'framer-motion';
import { weddingDetails } from '@/data/wedding';
import { generateWhatsAppUrl } from '@/lib/utils';

export function ClosingSection() {
  const handleWhatsAppShare = () => {
    const url = generateWhatsAppUrl(weddingDetails);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: weddingDetails.seo.title,
          text: weddingDetails.seo.description,
          url: window.location.href,
        });
      }
    } catch {
      // User cancelled share
    }
  };

  return (
    <section
      id="closing"
      className="relative py-12 sm:py-20 lg:py-32 bg-ivory"
      aria-labelledby="closing-heading"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute top-8 left-8 floral-corner top-left sm:top-16 sm:left-16" />
        <div className="absolute top-8 right-8 floral-corner top-right sm:top-16 sm:right-16" />
        <div className="absolute bottom-8 left-8 floral-corner bottom-left sm:bottom-16 sm:left-16" />
        <div className="absolute bottom-8 right-8 floral-corner bottom-right sm:bottom-16 sm:right-16" />
      </div>

      <div className="relative section-container max-w-3xl px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-8 sm:mb-12"
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="w-12 sm:w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
            <div className="relative w-16 sm:w-20 h-16 sm:h-20 rounded-full border-2 border-gold/30 flex items-center justify-center">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [-3, 3, -3],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-gradient-to-br from-gold to-gold/60 flex items-center justify-center shadow-[0_0_20px_#C5A46D]"
              >
                <svg className="w-4 sm:w-5 h-4 sm:h-5 text-ivory" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
              <div className="absolute inset-0 rounded-full bg-gold/20 blur-xl opacity-50" aria-hidden="true" />
            </div>
            <span className="w-12 sm:w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-center space-y-4 sm:space-y-6"
        >
          <blockquote className="font-display text-xl sm:text-2xl font-light text-maroon leading-relaxed">
            &ldquo;Your presence and blessings will make our celebration even more special.&rdquo;
          </blockquote>

          <div className="flex items-center justify-center gap-3">
            <span className="font-display text-lg sm:text-xl font-medium text-gold">
              {weddingDetails.bride.name} & {weddingDetails.groom.name}
            </span>
          </div>

          {weddingDetails.hashtag && (
            <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 bg-champagne/50 border border-gold/20 rounded-full">
              <svg className="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 1l3 9m-9 9L6 6m8 8v-2m0 2v2m2-2h2m-2 0h-2m-7-1 2 2m4-4-2-2m10 11-3-9m-9 9-3-9M12 3v18M3 12h18" />
              </svg>
              <span className="font-medium text-maroon text-xs sm:text-sm">{weddingDetails.hashtag}</span>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <button
            onClick={handleWhatsAppShare}
            className="btn-primary flex items-center gap-2 px-6 py-3 w-full sm:w-auto justify-center"
            aria-label="Share on WhatsApp"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            <span>Share on WhatsApp</span>
          </button>
          <button
            onClick={handleNativeShare}
            className="btn-primary flex items-center gap-2 px-6 py-3 w-full sm:w-auto justify-center border-brown/30 text-brown hover:border-brown hover:text-ivory"
            aria-label="Share via native share"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span>Share</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
          className="mt-10 sm:mt-16 flex items-center justify-center gap-2 sm:gap-3"
        >
          <span className="w-10 sm:w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
          <div className="flex items-center gap-1 sm:gap-2 text-gold/40">
            <svg className="w-3 sm:w-4 h-3 sm:h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 1l3 9m-9 9L6 6m8 8v-2m0 2v2m2-2h2m-2 0h-2m-7-1 2 2m4-4-2-2m10 11-3-9m-9 9-3-9M12 3v18M3 12h18" />
            </svg>
            <span className="text-[10px] sm:text-xs tracking-widest uppercase">Shubh Vivah</span>
            <svg className="w-3 sm:w-4 h-3 sm:h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 1l3 9m-9 9L6 6m8 8v-2m0 2v2m2-2h2m-2 0h-2m-7-1 2 2m4-4-2-2m10 11-3-9m-9 9-3-9M12 3v18M3 12h18" />
            </svg>
          </div>
          <span className="w-10 sm:w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 1.2, ease: 'easeOut' }}
          className="mt-8 sm:mt-12 text-center text-brown/50 text-[10px] sm:text-xs"
        >
          Made with love for our special day
        </motion.p>
      </div>
    </section>
  );
}