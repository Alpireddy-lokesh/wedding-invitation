'use client';

import { motion } from 'framer-motion';
import { weddingDetails } from '@/data/wedding';

const OrnamentIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 15V22M9 18H15" />
    <path d="M12 2C12 2 14 6 12 8C10 6 12 2 12 2ZM12 2C12 2 10 6 12 8C14 6 12 2 12 2Z" />
  </svg>
);

export function InvitationMessage() {
  return (
    <section
      id="invitation-message"
      className="relative py-12 sm:py-20 lg:py-32 bg-champagne/50"
      aria-labelledby="invitation-heading"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute top-8 left-8 floral-corner top-left sm:top-16 sm:left-16" />
        <div className="absolute top-8 right-8 floral-corner top-right sm:top-16 sm:right-16" />
        <div className="absolute bottom-8 left-8 floral-corner bottom-left sm:bottom-16 sm:left-16" />
        <div className="absolute bottom-8 right-8 floral-corner bottom-right sm:bottom-16 sm:right-16" />
      </div>

      <div className="relative section-container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2
            id="invitation-heading"
            className="font-display text-2xl sm:text-3xl font-medium text-maroon mb-4"
          >
            Wedding Invitation
          </h2>
          <div className="gold-divider-short" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="bg-ivory/80 backdrop-blur-sm border border-gold/20 rounded-2xl p-4 sm:p-6 lg:p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

          <div className="space-y-4 sm:space-y-6 text-center leading-relaxed text-brown">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-display text-base sm:text-lg font-medium text-maroon"
            >
              {weddingDetails.invitationMessage.opening}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-sm sm:text-base"
            >
              {weddingDetails.invitationMessage.body}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="font-medium text-maroon text-sm sm:text-base"
            >
              {weddingDetails.invitationMessage.closing}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex items-center justify-center gap-3 mt-6 sm:mt-8 pt-6 border-t border-gold/20"
            >
              <span className="font-display text-lg sm:text-xl font-medium text-gold">
                {weddingDetails.bride.name} & {weddingDetails.groom.name}
              </span>
            </motion.div>
          </div>

          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 text-gold/40">
            <span className="w-8 h-px bg-current" />
            {OrnamentIcon}
            <span className="w-8 h-px bg-current" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}