---
name: fix-image-errors
description: Fixed Next.js Image component width/fill conflicts and provided mobile viewing instructions
metadata:
  type: project
---

Fixed image component errors in the Next.js wedding invitation application:

1. **`src/components/HeroSection.tsx`**: Removed `width={288}` and `height={288}` from Image component using `fill` property
2. **`src/components/PhotoGallery.tsx`**: Removed `width={1200}` and `height={900}` from Image component using `fill` property

### Mobile viewing on same WiFi:
- Dev server already configured with `-H 0.0.0.0` in package.json dev script
- Access from mobile at `http://<LOCAL_IP>:3000` where LOCAL_IP is your machine's network IP
- Both devices must be on the same WiFi network

Related changes: git diff shows 2 files modified, removing conflicting width/height props from Image components that use `fill`.