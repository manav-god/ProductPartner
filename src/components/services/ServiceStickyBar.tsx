"use client";

import { useEffect, useRef, useState } from "react";
import { bookCallUrl } from "@/lib/navigation";

// "Bar that follows the scroll" (design board MvpStickyBar).
// Desktop: a pill with the page name, a progress line and "Book a call"; it takes the header's
// place once the hero button scrolls out of view and goes away when the contact form shows.
// Phone and tablet: the same button fixed to the bottom of the screen. Book a call opens Calendly.
// It is hidden while the hero button or the contact form is on screen, so two buttons never show.

export function ServiceStickyBar({ name }: { name: string }) {
  const [heroVisible, setHeroVisible] = useState(true);
  const [contactVisible, setContactVisible] = useState(false);
  const lineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const hero = document.querySelector(".svc-hero-btn");
    const contact = document.getElementById("contact");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting);
        if (entry.target === contact) setContactVisible(entry.isIntersecting);
      }
    });
    if (hero) observer.observe(hero);
    if (contact) observer.observe(contact);

    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const share = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${share})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const shown = !heroVisible && !contactVisible;

  useEffect(() => {
    const root = document.documentElement;
    if (shown) root.setAttribute("data-svc-bar", "");
    else root.removeAttribute("data-svc-bar");
    return () => root.removeAttribute("data-svc-bar");
  }, [shown]);

  return (
    <>
      <div className="svc-bar" data-shown={shown ? "" : undefined} inert={!shown}>
        <div className="svc-bar-pill">
          <a className="svc-bar-name" href="#">
            <img src="/images/icons/pp-mark.svg" alt="" width={32} height={22} />
            {name}
          </a>
          <span className="svc-bar-track" aria-hidden="true">
            <span className="svc-bar-line" ref={lineRef} />
          </span>
          <a className="svc-bar-btn" href={bookCallUrl} target="_blank" rel="noopener noreferrer">
            Book a call <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      <div className="svc-bar-phone" data-shown={shown ? "" : undefined} inert={!shown}>
        <a className="svc-bar-phone-btn" href={bookCallUrl} target="_blank" rel="noopener noreferrer">
          Book a call <span aria-hidden="true">→</span>
        </a>
      </div>
    </>
  );
}
