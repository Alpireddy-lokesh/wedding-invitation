'use client';

import { motion } from 'framer-motion';
import { weddingDetails } from '@/data/wedding';
import { formatWeddingDate, formatWeddingTime, getFullVenueAddress } from '@/data/wedding';

const MapPinIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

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

export function VenueSection() {
  const fullAddress = getFullVenueAddress(weddingDetails.venue);

  return (
    <section
      id="venue"
      className="relative py-12 sm:py-20 lg:py-32 bg-champagne/50"
      aria-labelledby="venue-heading"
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
            id="venue-heading"
            className="font-display text-2xl sm:text-3xl font-medium text-maroon mb-4"
          >
            Venue & Directions
          </h2>
          <div className="gold-divider-short" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="max-w-3xl mx-auto"
        >
          {/* Location Card - Box style with Google Maps redirect */}
          <a
            href={weddingDetails.venue.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
            aria-label={`Get directions to ${weddingDetails.venue.name} on Google Maps`}
          >
            <div className="relative bg-ivory border border-gold/30 rounded-2xl overflow-hidden image-frame shadow-lg shadow-gold/10 hover:shadow-gold/20 transition-shadow duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-champagne/30 to-ivory" />
              <div className="relative p-4 sm:p-6 z-10">
                <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-6">
                  <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                    <svg className="w-6 sm:w-7 h-6 sm:h-7 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0" /><circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-medium text-maroon group-hover:text-maroon/80 transition-colors">
                      {weddingDetails.venue.name}
                    </h3>
                    <p className="text-gold text-[10px] sm:text-xs font-medium tracking-wider uppercase mt-1">
                      Wedding Venue
                    </p>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4 text-brown">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-champagne/50 border border-gold/20 flex items-center justify-center mt-0.5">
                      {MapPinIcon}
                    </div>
                    <address className="not-italic text-sm sm:text-base leading-relaxed">
                      {fullAddress}
                    </address>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-gold/10">
                    <div className="w-6 h-6 rounded-full bg-champagne/50 border border-gold/20 flex items-center justify-center">
                      {CalendarIcon}
                    </div>
                    <span className="font-medium text-maroon text-sm sm:text-base">
                      {formatWeddingDate(weddingDetails.weddingDate)}
                    </span>
                    <span className="text-gold/50 mx-1 sm:mx-2" aria-hidden="true">•</span>
                    <span className="font-medium text-maroon text-sm sm:text-base">
                      {formatWeddingTime(weddingDetails.weddingTime)}
                    </span>
                  </div>
                </div>

                {/* Arrow indicator for clickable card */}
                <div className="mt-6 sm:mt-8 flex items-center justify-center text-gold/40 group-hover:text-gold transition-colors">
                  <span className="text-gold/60 text-xs font-medium tracking-widest">Tap to open in Google Maps</span>
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className="mt-8 sm:mt-10 text-center"
          >
            <a
              href={weddingDetails.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto px-8 py-4 text-lg text-center"
              aria-label={`Get directions to ${weddingDetails.venue.name} on Google Maps`}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17.5 19.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5M12 3v18M3 12h18" />
              </svg>
              Get Directions on Google Maps
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gold/20"
          >
            <h4 className="font-display text-lg font-medium text-maroon text-center mb-4 sm:mb-6">
              Additional Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 text-center">
              <InfoItem
                icon={CalendarIcon}
                title="Date"
                value={formatWeddingDate(weddingDetails.weddingDate)}
              />
              <InfoItem
                icon={ClockIcon}
                title="Time"
                value={formatWeddingTime(weddingDetails.weddingTime)}
              />
              <InfoItem
                icon={MapPinIcon}
                title="Venue"
                value={weddingDetails.venue.name}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoItem({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="p-3 sm:p-4 bg-ivory/80 border border-gold/20 rounded-xl">
      <div className="flex justify-center mb-2 sm:mb-3 text-gold" aria-hidden="true">
        {icon}
      </div>
      <p className="text-gold/70 text-[10px] sm:text-xs font-medium tracking-wider uppercase mb-1">
        {title}
      </p>
      <p className="text-maroon font-medium text-xs sm:text-sm">{value}</p>
    </div>
  );
}