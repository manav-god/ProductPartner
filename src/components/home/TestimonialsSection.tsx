import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const clientLogos = [
  { src: "/images/clientlogo/web/clubeduelz.webp", width: 43, alt: "Club Duelz" },
  { src: "/images/clientlogo/web/mediawise.webp", width: 46, alt: "Mediawise" },
  { src: "/images/clientlogo/web/statepharm.webp", width: 57, alt: "Statepharm" },
  { src: "/images/clientlogo/web/logo4.webp", width: 93, alt: "Client logo" },
  { src: "/images/clientlogo/web/logo5-clear.webp", width: 28, alt: "Client logo" },
  { src: "/images/clientlogo/web/dared.webp", width: 44, alt: "Dared" },
];

const quotes = [
  {
    quote: "“Manav was a highly diligent and dedicated partner to us.”",
    name: "Steve",
    role: "CEO, PD",
  },
  {
    quote: "“They brought a strong combination of strategic insight and execution.”",
    name: "Dawn M Price",
    role: "Sr Industry Engagement Manager, GSIC",
  },
  {
    quote:
      "“He built our multiplayer mobile game MVP from scratch, handling complex real-time features perfectly.”",
    name: "Nikodem Rafal",
    role: "CEO, Dared",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className={`${inter.className} scroll-mt-[120px] border-t border-[rgba(14,14,14,0.1)] bg-white text-[#0e0e0e]`}
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center px-5 py-[50px] text-center sm:p-[50px]">
        <p className="text-[12px] font-semibold tracking-[0.14em] text-[#5e5c58] uppercase">
          What partners say
        </p>
        <h2
          id="testimonials-heading"
          className="mt-6 max-w-[720px] text-[32px] leading-[1.25] font-medium tracking-[-0.038em] sm:text-[40px] lg:text-[46px]"
        >
          <span className="lg:block">“I’ve worked with product leaders</span>{" "}
          <span className="lg:block">twice Manav’s age. He catches</span>{" "}
          <span className="lg:block">things most of them miss.”</span>
        </h2>
        <p className="mt-8 text-[16px]">
          <span className="font-semibold">Vraj D</span>{" "}
          <span className="text-[14px] text-[#5e5c58]">Founder, Club Duelz</span>
        </p>

        <div className="mt-16 grid w-full gap-5 text-left lg:grid-cols-3">
          {quotes.map((item) => (
            <figure
              key={item.name}
              className="flex min-h-[239px] flex-col rounded-[24px] bg-[#f6f5f2] p-[30px]"
            >
              <blockquote className="text-[18px] leading-7 font-medium tracking-[-0.3px]">
                {item.quote}
              </blockquote>
              <figcaption className="mt-auto pt-6">
                <p className="text-[15px] font-semibold">{item.name}</p>
                <p className="mt-1 text-[13px] text-[#5e5c58]">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 w-full">
          <p className="mb-4 text-[12px] text-[#5e5c58] sm:hidden">Teams we’ve worked with</p>
          <div className="group/partner w-full overflow-hidden sm:hidden">
            <div className="partner-marquee__track flex w-max items-center gap-x-5">
              {[...clientLogos, ...clientLogos].map((logo, index) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={`${logo.src}-${index}`}
                  src={logo.src}
                  alt={index < clientLogos.length ? logo.alt : ""}
                  aria-hidden={index >= clientLogos.length ? true : undefined}
                  width={logo.width}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="h-11 w-auto shrink-0"
                />
              ))}
            </div>
          </div>
          <div className="hidden flex-wrap items-center justify-center gap-x-5 gap-y-4 sm:flex">
            <p className="mr-3 text-[12px] text-[#5e5c58]">Teams we’ve worked with</p>
            {clientLogos.map((logo) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={44}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
