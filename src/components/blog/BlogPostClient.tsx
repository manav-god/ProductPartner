"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import type { ContentsItem } from "@/lib/blog-headings";

/** The thin bar under the header that fills as the reader moves through the article. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const done = total > 0 ? -rect.top / total : rect.top < 0 ? 1 : 0;
      setProgress(Math.min(1, Math.max(0, done)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div className="bp-progress" aria-hidden="true">
      <div className="bp-progress-bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

/** Space kept above a heading after a jump: the fixed header (72px) plus a little air. */
const headingGap = 96;

/**
 * Jumps to a heading. The site's smooth-scroll library stops short of the target on long pages, so the link scrolls
 * the window itself and keeps the click from reaching the library.
 */
function goTo(event: ReactMouseEvent<HTMLAnchorElement>, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  event.nativeEvent.stopImmediatePropagation();
  const top = target.getBoundingClientRect().top + window.scrollY - headingGap;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  window.history.replaceState(null, "", `#${id}`);
}

/** The numbered table of contents. The section being read is highlighted and kept in view inside the box. */
export function ContentsNav({ items }: { items: ContentsItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (headings.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // The last heading that has passed a line a little below the header is the one being read.
      const line = 140;
      let current: string | null = null;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
        else break;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !active) return;
    const link = list.querySelector<HTMLElement>(`[data-id="${CSS.escape(active)}"]`);
    if (!link) return;
    // Scroll only the box, never the page.
    const top = link.offsetTop - list.clientHeight / 2 + link.clientHeight / 2;
    list.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [active]);

  return (
    <nav className="bp-toc" aria-label="Table of contents">
      <p className="bp-toc-title">Table of contents</p>
      <ol ref={listRef} className="bp-toc-list" data-lenis-prevent>
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => goTo(event, item.id)}
              data-id={item.id}
              className={active === item.id ? "is-active" : undefined}
              aria-current={active === item.id ? "true" : undefined}
            >
              {index + 1}. {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The author photo with the small chevron that opens the author's bio under the name. */
export function AuthorCard({
  photo,
  name,
  role,
  linkedin,
  bio,
}: {
  photo: ReactNode;
  name: string;
  role?: string | null;
  linkedin?: ReactNode;
  bio?: string | null;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bp-author">
      <div className="bp-avatar">
        {photo}
        {bio ? (
          <button
            type="button"
            className={`bp-avatar-toggle${open ? " is-open" : ""}`}
            aria-expanded={open}
            aria-controls="bp-author-bio"
            aria-label={open ? "Hide the author's bio" : "Show the author's bio"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : null}
      </div>
      <p className="bp-author-name">
        <span>{name}</span>
        {linkedin}
      </p>
      {role ? <p className="bp-author-role">{role}</p> : null}
      {bio ? (
        <div id="bp-author-bio" className="bp-author-bio" hidden={!open}>
          <p>{bio}</p>
        </div>
      ) : null}
    </div>
  );
}

const noSubscribe = () => () => {};

/** Reads the article aloud with the browser's own voice. Hidden where the browser has no speech. */
export function ListenButton({ targetId }: { targetId: string }) {
  const supported = useSyncExternalStore(
    noSubscribe,
    () => "speechSynthesis" in window,
    () => false,
  );
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  if (!supported) return null;

  const toggle = () => {
    const synth = window.speechSynthesis;
    if (state === "playing") {
      synth.pause();
      setState("paused");
      return;
    }
    if (state === "paused") {
      synth.resume();
      setState("playing");
      return;
    }
    const text = document.getElementById(targetId)?.innerText.trim();
    if (!text) return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.onend = () => setState("idle");
    utterance.onerror = () => setState("idle");
    synth.speak(utterance);
    setState("playing");
  };

  const label = state === "playing" ? "Pause reading" : state === "paused" ? "Resume reading" : "Listen to this article";

  return (
    <button type="button" className="bp-meta-icon bp-meta-button" onClick={toggle} aria-label={label} title={label}>
      {state === "playing" ? (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M5.5 4v8M10.5 4v8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M5.5 3.8v8.4L12 8z" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

/** Share menu: the phone's own share sheet where there is one, else links for each network and Copy link. */
export function ShareButton({ url, title }: { url: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent) {
        if (event.key === "Escape") setOpen(false);
        return;
      }
      if (!boxRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const onClick = async () => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
      } catch {
        // The reader closed the share sheet.
      }
      return;
    }
    setOpen((value) => !value);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { label: "Email", href: `mailto:?subject=${encodedTitle}&body=${encodedUrl}` },
  ];

  return (
    <div className="bp-share" ref={boxRef}>
      <button
        type="button"
        className="bp-meta-icon bp-meta-button"
        onClick={onClick}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Share this article"
        title="Share"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="11.5" cy="3.8" r="1.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="4.5" cy="8" r="1.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="11.5" cy="12.2" r="1.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M6.1 7.1l3.8-2.3M6.1 8.9l3.8 2.3" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      {open ? (
        <div className="bp-share-menu" role="menu">
          {links.map((link) => (
            <a
              key={link.label}
              role="menuitem"
              href={link.href}
              target={link.label === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button type="button" role="menuitem" onClick={copy}>
            {copied ? "Link copied" : "Copy link"}
          </button>
        </div>
      ) : null}
    </div>
  );
}

/**
 * The view count in the article details. The page shows the saved count; the first visit of the day from this browser
 * adds one and shows the new number.
 */
export function ViewCount({ slug, initial }: { slug: string; initial: number }) {
  const [views, setViews] = useState(initial);
  const started = useRef(false);

  useEffect(() => {
    // Once per page load, even when React runs the effect twice in development.
    if (started.current) return;
    started.current = true;
    const day = new Date().toISOString().slice(0, 10);
    const key = `pp-view:${slug}`;
    let counted = false;
    try {
      counted = window.localStorage.getItem(key) === day;
    } catch {
      // Private mode without storage: count this visit.
    }
    // Already counted today: only fetch the current number. Otherwise add this visit.
    const request = counted
      ? fetch(`/api/blog-views?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
      : fetch("/api/blog-views", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ slug }),
          keepalive: true,
        });
    request
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { ok?: boolean; views?: number } | null) => {
        if (!data?.ok || typeof data.views !== "number") return;
        setViews(data.views);
        if (counted) return;
        try {
          window.localStorage.setItem(key, day);
        } catch {
          // Nothing to remember without storage.
        }
      })
      .catch(() => {});
  }, [slug]);

  return <span>{new Intl.NumberFormat("en-US").format(views)}</span>;
}
