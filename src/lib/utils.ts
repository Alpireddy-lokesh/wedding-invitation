import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Format countdown time
export function formatCountdownTime(totalSeconds: number) {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

// Check if wedding has passed
export function hasWeddingPassed(weddingDate: string, weddingTime: string, timezone: string): boolean {
  const weddingDateTime = new Date(`${weddingDate}T${weddingTime}:00`);
  const now = new Date();
  return now > weddingDateTime;
}

// Get time until wedding in seconds
export function getTimeUntilWedding(weddingDate: string, weddingTime: string, timezone: string): number {
  const weddingDateTime = new Date(`${weddingDate}T${weddingTime}:00`);
  const now = new Date();
  const diff = weddingDateTime.getTime() - now.getTime();
  return Math.max(0, Math.floor(diff / 1000));
}

// Debounce function
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Preload image
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
}

// Generate WhatsApp share URL
export function generateWhatsAppUrl(weddingDetails: { bride: { name: string }; groom: { name: string }; seo: { title: string; description: string } }) {
  const text = `${weddingDetails.seo.title}\n\n${weddingDetails.seo.description}\n\n${window.location.origin}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}