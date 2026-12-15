"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";

type Tone = "dark" | "light";
type PhoneFieldType = ComponentType<{ tone?: Tone }>;

function PhonePlaceholder({ tone, onWake }: { tone: Tone; onWake: () => void }) {
  return (
    <label className="block">
      <span
        className={`mb-2 block text-[13px] font-medium ${tone === "light" ? "text-[#45433f]" : "text-white/70"}`}
      >
        Phone number
      </span>
      <input
        type="tel"
        readOnly
        onFocus={onWake}
        placeholder="Enter phone number"
        className={`${tone === "light" ? "phone-field phone-field--light text-[#0e0e0e] placeholder:text-[#8a8883]" : "phone-field text-white placeholder:text-white/35"} text-[15px] outline-none`}
      />
      <input type="hidden" name="phone" value="" />
    </label>
  );
}

/**
 * The phone input and its country data (~200 KB of script) load only when the form comes near the screen, instead
 * of on every page with the footer form. Until then a same-size placeholder holds the space, so nothing moves.
 */
export function LazyPhoneField({ tone = "dark" }: { tone?: Tone }) {
  const ref = useRef<HTMLDivElement>(null);
  const [PhoneField, setPhoneField] = useState<PhoneFieldType | null>(null);
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    if (wanted) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setWanted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setWanted(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [wanted]);

  useEffect(() => {
    if (!wanted || PhoneField) return;
    let alive = true;
    import("@/components/PhoneField").then((mod) => {
      if (alive) setPhoneField(() => mod.PhoneField);
    });
    return () => {
      alive = false;
    };
  }, [wanted, PhoneField]);

  return (
    <div ref={ref} className="sm:col-span-2" onPointerEnter={() => setWanted(true)}>
      {PhoneField ? (
        <PhoneField tone={tone} />
      ) : (
        <PhonePlaceholder tone={tone} onWake={() => setWanted(true)} />
      )}
    </div>
  );
}
