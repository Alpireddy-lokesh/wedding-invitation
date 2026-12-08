'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';
import { weddingDetails } from '@/data/wedding';
import { formatCountdownTime, getTimeUntilWedding, hasWeddingPassed } from '@/lib/utils';

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeUntilWedding(
    weddingDetails.weddingDate,
    weddingDetails.weddingTime,
    weddingDetails.timezone
  ));
  const [weddingPassed, setWeddingPassed] = useState(hasWeddingPassed(
    weddingDetails.weddingDate,
    weddingDetails.weddingTime,
    weddingDetails.timezone
  ));

  const daysSpring = useSpring(useMotionValue(timeLeft > 0 ? Math.floor(timeLeft / 86400) : 0), {
    stiffness: 200,
    damping: 20,
  });
  const hoursSpring = useSpring(useMotionValue(timeLeft > 0 ? Math.floor((timeLeft % 86400) / 3600) : 0), {
    stiffness: 200,
    damping: 20,
  });
  const minutesSpring = useSpring(useMotionValue(timeLeft > 0 ? Math.floor((timeLeft % 3600) / 60) : 0), {
    stiffness: 200,
    damping: 20,
  });
  const secondsSpring = useSpring(useMotionValue(timeLeft > 0 ? timeLeft % 60 : 0), {
    stiffness: 200,
    damping: 20,
  });

  useEffect(() => {
    if (weddingPassed) return;

    const updateTimer = () => {
      const remaining = getTimeUntilWedding(
        weddingDetails.weddingDate,
        weddingDetails.weddingTime,
        weddingDetails.timezone
      );

      const passed = hasWeddingPassed(
        weddingDetails.weddingDate,
        weddingDetails.weddingTime,
        weddingDetails.timezone
      );

      if (passed && !weddingPassed) {
        setWeddingPassed(true);
        setTimeLeft(0);
        return;
      }

      setTimeLeft(remaining);

      const formatted = formatCountdownTime(remaining);
      daysSpring.set(formatted.days);
      hoursSpring.set(formatted.hours);
      minutesSpring.set(formatted.minutes);
      secondsSpring.set(formatted.seconds);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [daysSpring, hoursSpring, minutesSpring, secondsSpring, weddingPassed]);

  if (weddingPassed) {
    return (
      <section
        id="countdown"
        className="relative py-12 sm:py-20 lg:py-32 bg-ivory"
        aria-labelledby="countdown-heading"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <div className="absolute top-8 left-8 floral-corner top-left sm:top-16 sm:left-16" />
          <div className="absolute top-8 right-8 floral-corner top-right sm:top-16 sm:right-16" />
          <div className="absolute bottom-8 left-8 floral-corner bottom-left sm:bottom-16 sm:left-16" />
          <div className="absolute bottom-8 right-8 floral-corner bottom-right sm:bottom-16 sm:right-16" />
        </div>

        <div className="relative section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <h2
              id="countdown-heading"
              className="font-display text-2xl sm:text-3xl font-medium text-maroon mb-6"
            >
              The Celebration Has Begun
            </h2>
            <div className="gold-divider-short mb-6" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="inline-flex items-center gap-3 px-5 sm:px-8 py-4 sm:py-6 bg-champagne/50 border border-gold/20 rounded-2xl"
          >
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gold" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <p className="font-display text-xl sm:text-2xl font-medium text-maroon">
              {weddingDetails.bride.name} & {weddingDetails.groom.name}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className="mt-6 text-brown text-base sm:text-lg max-w-xl mx-auto px-4"
          >
            Thank you for being part of our special day. Your love and blessings mean the world to us.
          </motion.p>
        </div>
      </section>
    );
  }

  return (
    <section
      id="countdown"
      className="relative py-12 sm:py-20 lg:py-32 bg-ivory"
      aria-labelledby="countdown-heading"
      aria-live="polite"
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
            id="countdown-heading"
            className="font-display text-2xl sm:text-3xl font-medium text-maroon mb-4"
          >
            Countdown to Our Wedding
          </h2>
          <div className="gold-divider-short" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-4"
          role="timer"
          aria-label="Wedding countdown timer"
        >
          <CountdownUnit
            value={daysSpring}
            label="Days"
            ariaLabel="Days until wedding"
          />
          <CountdownUnit
            value={hoursSpring}
            label="Hours"
            ariaLabel="Hours until wedding"
          />
          <CountdownUnit
            value={minutesSpring}
            label="Minutes"
            ariaLabel="Minutes until wedding"
          />
          <CountdownUnit
            value={secondsSpring}
            label="Seconds"
            ariaLabel="Seconds until wedding"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
          className="text-center mt-8 sm:mt-10 text-brown text-base sm:text-lg max-w-xl mx-auto px-4"
        >
          We can&apos;t wait to celebrate this beautiful milestone with you!
        </motion.p>
      </div>
    </section>
  );
}

function CountdownUnit({
  value,
  label,
  ariaLabel,
}: {
  value: ReturnType<typeof useSpring>;
  label: string;
  ariaLabel: string;
}) {
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;

  return (
    <div className="flex flex-col items-center" role="group" aria-label={ariaLabel}>
      <motion.div
        className={`relative w-16 sm:w-20 h-16 sm:h-20 bg-ivory border border-gold/30 rounded-xl flex items-center justify-center shadow-lg image-frame overflow-hidden`}
        aria-hidden="true"
      >
        <motion.span
          style={{ y: value }}
          className="font-display text-2xl sm:text-3xl font-bold text-maroon"
        >
          {value.get().toString().padStart(2, '0')}
        </motion.span>
      </motion.div>
      <span className="text-gold text-[10px] sm:text-xs font-medium tracking-widest mt-1 uppercase">
        {label}
      </span>
    </div>
  );
}