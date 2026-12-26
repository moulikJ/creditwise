/**
 * Thin reading-progress bar along the top of the page.
 * (The old mouse-wheel inertia lived here. It fought the browser's own
 * smooth scrolling and made pinned sections judder, so it was removed.)
 */
export function SmoothScroll() {
  return <div className="scroll-progress" aria-hidden="true" />;
}
