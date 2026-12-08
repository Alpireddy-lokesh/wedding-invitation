---
name: fix-venue-arrow
description: Fixed broken SVG arrow icon in Venue section Google Maps link
metadata:
  type: project
---

Fixed the arrow icon next to "Tap to open in Google Maps" in `src/components/VenueSection.tsx`:
- Removed broken inline SVG path `M5 12h14M12 5l7 7-7 7` that was rendering overlapping strokes as a messy cross
- Replaced with `ArrowRight` icon from `lucide-react` (already installed dependency)
- Added proper hover styling via `group-hover:text-gold` class

Related memory: [[fix-image-errors]] — also fixed Image component width/fill conflicts in HeroSection.tsx and PhotoGallery.tsx.