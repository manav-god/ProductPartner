"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { FillButton } from "@/components/FillButton";
import { SiteLogo } from "@/components/SiteLogo";
import { ChevronDown } from "@/components/icons";
import { bookCallUrl, primaryNav, type NavItem, type NavLink } from "@/lib/navigation";

function GetInTouchButton({
  className = "",
  onClick,
  onDark = false,
}: {
  className?: string;
  onClick?: () => void;
  onDark?: boolean;
}) {
  return (
    <FillButton
      href="/contact"
      onClick={onClick}
      variant={onDark ? "white-orange" : "black-white"}
      className={`h-11 rounded-full px-5 text-[15px] ${className}`}
    >
      Get in touch
    </FillButton>
  );
}

const servicePaths = [
  "/product-development",
  "/product-management",
  "/product-marketing",
  "/ai-development",
  "/cloud-engineering",
  "/custom-software-development",
  "/data-engineering",
  "/mobile-app-development",
  "/mvp-app-development",
  "/saas-platform-development",
  "/sports-mvp-app-development",
  "/web-application-development",
];
const offeringPaths = servicePaths.slice(3);
const industryPaths = ["/sports-tech", "/healthcare-technology", "/logistics-transportation-technology", "/ecommerce"];

/** The top-level menu item the current page sits under (shown in semibold). */
function currentSection(pathname: string): string | null {
  const under = (base: string) => pathname === base || pathname.startsWith(`${base}/`);
  if (servicePaths.some(under)) return "Services";
  if (industryPaths.some(under)) return "Industries";
  if (under("/work")) return "Our work";
  if (under("/blog")) return "Blogs";
  return null;
}

function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const current = currentSection(pathname) === item.label;
  const isServices = item.label === "Services";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div
      className="relative flex h-full items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        // Close when keyboard focus moves out of this menu (so two menus never show at once).
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        className={`inline-flex h-11 items-center gap-1.5 text-[15px] text-inherit transition-colors ${
          current ? "font-semibold" : "font-medium"
        } ${
          isServices
            ? `-mx-3.5 rounded-full px-3.5 ${open ? "bg-[#f6f5f2]" : "hover:bg-[#f6f5f2]"}`
            : "hover:opacity-60"
        }`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {item.label}
        <ChevronDown
          className={`h-2.5 w-2.5 opacity-45 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {isServices ? (
        <ServicesMenu item={item} open={open} pathname={pathname} onNavigate={() => setOpen(false)} />
      ) : (
      <div
        className={`absolute left-0 top-[calc(50%+18px)] z-50 w-[320px] transition-[opacity,visibility] duration-150 ${
          open
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-[14px] border border-[rgba(14,14,14,0.08)] bg-white shadow-[0_12px_40px_rgba(20,16,12,0.08)]">
          <ul className="py-2">
            {item.children?.map((child) => (
              <li key={child.href + child.label}>
                <DropdownLink child={child} onClick={() => setOpen(false)} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      )}
    </div>
  );
}

/** Services menu (design board "Services menu, open"): the three services and a workshop card. */
function ServicesMenu({
  item,
  open,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  open: boolean;
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div
      className={`absolute top-full -left-[325px] z-50 w-[660px] pt-[21px] transition-[opacity,visibility] duration-150 ${
        open ? "pointer-events-auto visible opacity-100" : "pointer-events-none invisible opacity-0"
      }`}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_248px] gap-3 rounded-[24px] border border-[rgba(14,14,14,0.08)] bg-white p-3 shadow-[0_24px_56px_rgba(20,16,12,0.14)]">
        <ul className="flex flex-col gap-0.5">
          {item.children?.map((child) => {
            // The nine service pages sit under Product Development (as in their breadcrumb).
            const current =
              pathname === child.href ||
              (child.href === "/product-development" && offeringPaths.includes(pathname));
            return (
              <li key={child.href + child.label}>
                <Link
                  href={child.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => {
                    onNavigate();
                    (document.activeElement as HTMLElement | null)?.blur();
                  }}
                  className={`flex flex-col gap-1 rounded-[14px] px-4 py-3.5 transition-colors hover:bg-[#f6f5f2] focus-visible:bg-[#f6f5f2] ${
                    current ? "bg-[#f6f5f2]" : ""
                  }`}
                >
                  <span className="text-[17px] leading-[20px] font-semibold tracking-[-0.02em] text-[#0e0e0e]">
                    {child.label}
                  </span>
                  {child.description ? (
                    <span className="text-[14px] leading-[1.45] text-[#6a6864]">{child.description}</span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        <aside className="relative flex flex-col justify-between gap-[18px] overflow-hidden rounded-[16px] bg-[#0e0e0e] p-[22px] text-[#f4f3ef]">
          <div
            aria-hidden="true"
            className="absolute -top-[90px] -right-[90px] h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.55)_0,rgba(255,90,31,0.18)_38%,rgba(255,90,31,0)_68%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -top-[70px] -right-[70px] h-[220px] w-[220px] rounded-full bg-[repeating-radial-gradient(circle,rgba(244,243,239,0)_0_17px,rgba(244,243,239,0.07)_17px_18px)]"
          />
          <div className="relative flex flex-col gap-3.5">
            <svg aria-hidden="true" width="46" height="46" viewBox="0 0 46 46" className="block">
              <circle cx="23" cy="23" r="19" fill="#0E0E0E" stroke="#3A3936" strokeWidth="4" />
              <path d="M23 4 A19 19 0 1 1 4 23" fill="none" stroke="#FF5A1F" strokeWidth="4" strokeLinecap="round" />
              <path d="M23 13 V23 H15" fill="none" stroke="#F4F3EF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="text-[22px] leading-[1.12] font-semibold tracking-[-0.03em] text-[#f4f3ef]">
              Free 45-minute product workshop
            </p>
            <p className="text-[14px] leading-[1.5] text-[#d9d7d2]">
              Got something you want to build? Let&apos;s talk it through. 45 minutes, on us.
            </p>
          </div>
          <a
            href={bookCallUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="relative flex min-h-12 items-center justify-between gap-2 rounded-full bg-[#ff5a1f] py-0 pr-1.5 pl-5 text-[15px] font-semibold text-[#0e0e0e] transition-colors hover:bg-[#ff6d38]"
          >
            Book a call
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-[#0e0e0e] text-white">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 7h9M7.5 3.5 11 7l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        </aside>
      </div>
    </div>
  );
}

function MenuToggleIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-[18px]" aria-hidden="true">
      <span
        className={`nav-drawer__icon-line absolute top-0 left-0 h-0.5 w-full rounded-full bg-current ${
          open ? "translate-y-[7px] rotate-45" : ""
        }`}
      />
      <span
        className={`nav-drawer__icon-line absolute top-[7px] left-0 h-0.5 w-full rounded-full bg-current ${
          open ? "scale-x-0 opacity-0" : ""
        }`}
      />
      <span
        className={`nav-drawer__icon-line absolute top-3.5 left-0 h-0.5 w-full rounded-full bg-current ${
          open ? "-translate-y-[7px] -rotate-45" : ""
        }`}
      />
    </span>
  );
}

function DropdownLink({
  child,
  onClick,
}: {
  child: NavLink;
  onClick?: () => void;
}) {
  return (
    <Link
      href={child.href}
      onClick={() => {
        onClick?.();
        (document.activeElement as HTMLElement | null)?.blur();
      }}
      className="group/item block px-5 py-3 transition-colors hover:bg-[#f4f3ef]"
    >
      <span className="block text-[15px] font-semibold text-[#0e0e0e]">{child.label}</span>
      {child.description ? (
        <span className="mt-0.5 block text-[13px] leading-snug text-[#6a6864]">
          {child.description}
        </span>
      ) : null}
    </Link>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const panelId = useId();
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
    setOpenSection(null);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    function onChange() {
      if (desktop.matches) {
        setMobileOpen(false);
        setOpenSection(null);
      }
    }
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const background = document.querySelectorAll("main, footer");
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    background.forEach((element) => {
      if (mobileOpen) element.setAttribute("inert", "");
      else element.removeAttribute("inert");
    });

    if (!mobileOpen) {
      return () => {
        document.body.style.overflow = "";
        background.forEach((element) => element.removeAttribute("inert"));
      };
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenSection(null);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      background.forEach((element) => element.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  function closeMobile() {
    setMobileOpen(false);
    setOpenSection(null);
  }

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 text-[#0e0e0e] sm:pt-5">
      {/* Same width as the footer: max 1500px, 20 / 32 / 48px side padding. */}
      <div className="mx-auto w-full max-w-[1500px] px-5 sm:px-8 lg:px-12">
      <div
        className="svc-header site-header-pill pointer-events-auto relative z-50 flex h-[66px] w-full items-center justify-between gap-3 rounded-full border border-[rgba(14,14,14,0.08)] bg-white py-[10px] pr-[10px] pl-5 shadow-[0_10px_30px_rgba(20,16,12,0.08)] sm:pl-7"
        inert={mobileOpen}
      >
        <SiteLogo withWordmark tone="ink" compact />

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          <nav className="flex items-center gap-5 xl:gap-7" aria-label="Primary">
            {primaryNav.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.label} item={item} />
              ) : (
                <Link
                  key={item.label}
                  href={item.href || "/"}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`inline-flex h-11 items-center text-[15px] transition-colors hover:text-[#0e0e0e]/60 ${
                    currentSection(pathname) === item.label ? "font-semibold" : "font-medium"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center">
            <GetInTouchButton />
          </div>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-inherit lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls={panelId}
          onClick={() => {
            if (mobileOpen) closeMobile();
            else setMobileOpen(true);
          }}
        >
          <MenuToggleIcon open={mobileOpen} />
        </button>
      </div>
      </div>

      <div
        id={panelId}
        className={`nav-drawer pointer-events-auto fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-white lg:hidden ${
          mobileOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="shrink-0 border-b border-[rgba(14,14,14,0.08)]">
        <div className="mx-auto flex h-[72px] w-full max-w-[1500px] items-center justify-between gap-3 px-5 sm:px-8">
          <div className="contents" onClick={closeMobile}>
            <SiteLogo withWordmark tone="ink" compact />
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full"
            aria-label="Close menu"
            onClick={closeMobile}
          >
            <MenuToggleIcon open />
          </button>
        </div>
        </div>
        <nav
          className="mx-auto flex w-full max-w-[1500px] flex-1 flex-col px-5 pt-2 pb-8 sm:px-8"
          aria-label="Mobile"
        >
          {primaryNav.map((item, index) => {
            const motionClass = `nav-drawer__item ${
              mobileOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
            }`;
            const motionStyle = {
              transitionDelay: mobileOpen ? `${90 + index * 50}ms` : "0ms",
            };

            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href || "/"}
                  onClick={closeMobile}
                  className={`${motionClass} border-b border-[rgba(14,14,14,0.08)] py-4 text-[18px] leading-none font-semibold tracking-[-0.02em] text-[#0e0e0e] sm:py-5 sm:text-[20px]`}
                  style={motionStyle}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openSection === item.label;

            return (
              <div
                key={item.label}
                className={`${motionClass} border-b border-[rgba(14,14,14,0.08)]`}
                style={motionStyle}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-4 text-left text-[18px] leading-none font-semibold tracking-[-0.02em] text-[#0e0e0e] sm:py-5 sm:text-[20px]"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setOpenSection((current) => (current === item.label ? null : item.label))
                  }
                >
                  {item.label}
                  <ChevronDown
                    className={`h-3 w-3 text-[#0e0e0e]/45 transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                  inert={!isOpen}
                  aria-hidden={!isOpen}
                >
                  <ul className="overflow-hidden">
                    {item.children.map((child) => (
                      <li key={child.href + child.label}>
                        <DropdownLink child={child} onClick={closeMobile} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          <div
            className={`nav-drawer__item mt-auto pt-10 ${
              mobileOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
            }`}
            style={{ transitionDelay: mobileOpen ? `${90 + primaryNav.length * 50}ms` : "0ms" }}
          >
            <GetInTouchButton className="w-full justify-center" onClick={closeMobile} />
          </div>
        </nav>
      </div>
    </header>
  );
}
