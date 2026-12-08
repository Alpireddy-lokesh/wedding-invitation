'use client';

import { motion } from 'framer-motion';
import { weddingDetails } from '@/data/wedding';
import { formatWeddingDate, formatWeddingTime } from '@/data/wedding';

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

const MapPinIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const SparkleIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1l3 9m-9 9L6 6m8 8v-2m0 2v2m2-2h2m-2 0h-2m-7-1 2 2m4-4-2-2m10 11-3-9m-9 9-3-9M12 3v18M3 12h18" />
  </svg>
);

interface EventItem {
  name: string;
  date: string;
  time: string;
  venue: string;
  address?: string;
  isMain?: boolean;
}

export function WeddingEvents() {
  const mainEvent: EventItem = {
    name: 'Wedding Ceremony',
    date: weddingDetails.weddingDate,
    time: weddingDetails.weddingTime,
    venue: weddingDetails.venue.name,
    address: weddingDetails.venue.address,
    isMain: true,
  };

  const additionalEvents: EventItem[] = (weddingDetails.ceremonies || [])
    .filter(c => c.name !== 'Wedding Ceremony')
    .map(c => ({
      name: c.name,
      date: c.date,
      time: c.time,
      venue: c.venue,
      address: c.address,
      isMain: false,
    }));

  const allEvents = [mainEvent, ...additionalEvents];

  return (
    <section
      id="events"
      className="relative py-12 sm:py-20 lg:py-32 bg-ivory"
      aria-labelledby="events-heading"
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
            id="events-heading"
            className="font-display text-2xl sm:text-3xl font-medium text-maroon mb-4"
          >
            Wedding Ceremonies
          </h2>
          <div className="gold-divider-short" />
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6">
          {allEvents.map((event, index) => (
            <motion.article
              key={event.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              className="relative group"
            >
              <EventCard event={event} isMain={event.isMain ?? false} />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EventCard({
  event,
  isMain,
}: {
  event: {
    name: string;
    date: string;
    time: string;
    venue: string;
    address?: string;
    isMain?: boolean;
  };
  isMain: boolean;
}) {
  const isMainEvent = isMain ?? false;

  return (
    <div className="relative bg-ivory border border-gold/20 rounded-2xl overflow-hidden image-frame">
      {isMainEvent && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold to-gold/20" />
      )}

      <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold/20 rounded-tl-2xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-gold/20 rounded-tr-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-gold/20 rounded-bl-2xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gold/20 rounded-br-2xl pointer-events-none" />

      <div className="p-4 sm:p-6 relative">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-champagne/50 border border-gold/20 flex items-center justify-center">
              {SparkleIcon}
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-medium text-maroon">
                {event.name}
              </h3>
              {isMainEvent && (
                <span className="text-gold text-[10px] sm:text-xs font-medium tracking-widest uppercase">
                  Main Ceremony
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm sm:text-base">
          <EventDetail
            icon={CalendarIcon}
            label="Date"
            value={formatWeddingDate(event.date)}
          />
          <EventDetail
            icon={ClockIcon}
            label="Time"
            value={formatWeddingTime(event.time)}
          />
          <EventDetail
            icon={MapPinIcon}
            label="Venue"
            value={event.venue}
            className="sm:col-span-2"
          />
          {event.address && (
            <EventDetail
              icon={MapPinIcon}
              label="Address"
              value={event.address}
              className="sm:col-span-2 text-xs sm:text-sm"
            />
          )}
        </div>
      </div>
    </div>
  );
}

function EventDetail({
  icon,
  label,
  value,
  className = '',
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={`flex items-start gap-2 sm:gap-3 text-brown ${className}`}>
      <div className="flex-shrink-0 mt-0.5 text-gold" aria-hidden="true">
        {icon}
      </div>
      <div>
        <span className="text-gold/70 text-[10px] sm:text-xs font-medium tracking-wider uppercase block mb-0.5">
          {label}
        </span>
        <span className="text-maroon font-medium text-sm sm:text-base">{value}</span>
      </div>
    </div>
  );
}