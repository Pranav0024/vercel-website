"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targets = [
  "main section", ".page-intro", ".section-heading", ".capability-strip",
  ".perspective-image", ".perspective-copy", ".process-header", ".process-card",
  ".product-preview", ".catalogue-card", ".catalogue-toolbar", ".catalogue-summary",
  ".catalogue-note", ".enquiry-banner", ".two-column > *", ".site-footer",
].join(", ");

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const seen = new WeakSet<Element>();
    const pending = new Set<Element>();
    const animations = new Map<Element, Animation>();
    let frame = 0;

    function reveal(element: Element, immediate = false) {
      const animation = animations.get(element);
      if (animation) {
        if (immediate || motion.matches) { animation.cancel(); animations.delete(element); }
        else animation.play();
      }
      pending.delete(element);
      observer.unobserve(element);
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) reveal(entry.target);
    }, { rootMargin: "0px 0px -32px 0px", threshold: 0 });

    function scan() {
      if (motion.matches) return;
      for (const element of document.querySelectorAll(targets)) {
        // Animate individual blocks, never both a section and its children.
        if (seen.has(element) || element.querySelector(targets)) continue;
        seen.add(element);
        // Keep the initial viewport and restored scroll positions fully visible.
        if (element.getBoundingClientRect().top < window.innerHeight) continue;
        // Web animations do not mutate React-owned class/style attributes while
        // streamed client boundaries are still hydrating.
        const animation = element.animate(
          [{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }],
          { duration: 550, easing: "cubic-bezier(.2,.65,.3,1)", fill: "both" },
        );
        animation.pause();
        animation.onfinish = () => { animation.cancel(); animations.delete(element); };
        animations.set(element, animation);
        pending.add(element);
        observer.observe(element);
      }
    }

    function onMotionChange() {
      if (motion.matches) {
        pending.forEach(element => reveal(element, true));
        animations.forEach(animation => animation.cancel());
        animations.clear();
      }
      else scan();
    }

    const changes = new MutationObserver(records => {
      if (!records.some(record => [...record.addedNodes].some(node => node.nodeType === 1))) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    scan();
    changes.observe(document.body, { childList: true, subtree: true });
    motion.addEventListener("change", onMotionChange);
    // Keyboard navigation must never focus a visually hidden element.
    function onFocus(event: FocusEvent) {
      if (event.target instanceof Element) {
        for (const element of animations.keys()) {
          if (element.contains(event.target)) reveal(element, true);
        }
      }
    }
    document.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      changes.disconnect();
      observer.disconnect();
      animations.forEach(animation => animation.cancel());
      motion.removeEventListener("change", onMotionChange);
      document.removeEventListener("focusin", onFocus);
    };
  }, [pathname]);

  return null;
}
