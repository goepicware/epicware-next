// `animate`, not `whileInView` — a `whileInView` + `viewport:{once:true}`
// fade (see components/maps-fix/motion.ts) can get stuck invisible in
// in-app browsers (WhatsApp, Instagram) that never fire the intersection
// callback correctly. This page is ad-driven, in-app-browser-heavy
// traffic, so it fades in on mount instead.
export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
});
