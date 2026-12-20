"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function useScrollChoreography() {
  useEffect(() => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Update ScrollTrigger on Lenis scroll
    lenis.on("scroll", ScrollTrigger.update);

    // Integrate Lenis with GSAP ticker
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // --- ANIMATIONS ---

    // 1. Subtle Parallax for dot-grid background
    gsap.to(".dot-grid", {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

    // 2. Page Panels Stagger Reveal & Pinning
    const panels = gsap.utils.toArray(".notebook-panel") as HTMLElement[];
    panels.forEach((panel) => {
      // Fade in and slide up slightly as they enter the viewport
      gsap.fromTo(
        panel,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 85%", // start when top of panel is 85% down viewport
            toggleActions: "play none none none",
          },
        }
      );
    });

    // 3. Scroll-Pinning Level Transitions (desktop only, respects reduced motion)
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      // Projects is not pinned: its height changes when Other projects expands,
      // and a pin spacer calculated before that would clip the expanded cards.
      const levelIds = ["#skills", "#the-lab", "#guild-hall"];
      levelIds.forEach((id) => {
        ScrollTrigger.create({
          trigger: id,
          pin: true,
          start: "top 8%",
          end: "+=160",
          scrub: 1.2,
        });
      });
    });

    // Pause/resume Lenis when project detail modal opens/closes
    const handleModalOpen = () => lenis.stop();
    const handleModalClose = () => lenis.start();
    window.addEventListener("portfolio-modal-open", handleModalOpen);
    window.addEventListener("portfolio-modal-close", handleModalClose);

    // Cleanup
    return () => {
      window.removeEventListener("portfolio-modal-open", handleModalOpen);
      window.removeEventListener("portfolio-modal-close", handleModalClose);
      mm.revert();
      lenis.destroy();
      gsap.ticker.remove(tick);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
}
