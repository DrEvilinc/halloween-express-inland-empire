import Countdown from "@/components/Countdown";
import FloatingIcons from "@/components/FloatingIcons";

const PHONE_DISPLAY = "(909) 609-5954";
const PHONE_TEL = "+19096095954";
const ADDRESS = "8945 Central Ave, Montclair, CA 91763";
const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=8945+Central+Ave,+Montclair,+CA+91763";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=8945+Central+Ave,+Montclair,+CA+91763&t=&z=15&ie=UTF8&iwloc=&output=embed";
const GOOGLE_SEARCH_URL =
  "https://www.google.com/search?q=halloween+express+inland+empire";
const INSTAGRAM_URL = "https://www.instagram.com/halloweenexpressinlandempire/";
const YELP_URL = "https://www.yelp.com/biz/halloween-express-inland-empire-montclair";

const HOURS = [
  { day: "Monday", hours: "12PM – 8PM" },
  { day: "Tuesday", hours: "Closed" },
  { day: "Wednesday", hours: "Closed" },
  { day: "Thursday", hours: "12PM – 8PM" },
  { day: "Friday", hours: "12PM – 8PM" },
  { day: "Saturday", hours: "12PM – 8PM" },
  { day: "Sunday", hours: "12PM – 8PM" },
];

function PumpkinMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2c.6 0 1 .6.8 1.2L12 5.5l-.8-2.3c-.2-.6.2-1.2.8-1.2Z"
        fill="#8FD14F"
      />
      <ellipse cx="12" cy="14" rx="9" ry="8" fill="#C94C13" />
      <path d="M6 14c0-4.4 2.7-8 6-8" stroke="#F07830" strokeWidth="1" opacity="0.5" />
      <path d="M12 14c0-4.4 0-8 0-8" stroke="#F07830" strokeWidth="1" opacity="0.5" />
      <path d="M18 14c0-4.4-2.7-8-6-8" stroke="#F07830" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-spooky overflow-x-hidden">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-ink/70 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PumpkinMark />
            <div className="leading-tight">
              <p className="font-display text-lg sm:text-xl text-pumpkinLight tracking-wide">
                Halloween Express
              </p>
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/60 -mt-1">
                Inland Empire
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="hidden sm:inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 hover:text-white hover:border-pumpkin/60 transition"
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-pumpkin px-4 py-2 text-sm font-semibold text-white hover:bg-pumpkinLight transition shadow-lg shadow-pumpkin/30"
            >
              Get Directions
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative px-4 sm:px-6 pt-16 pb-24 sm:pt-24 sm:pb-32">
        <FloatingIcons />
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 text-xs sm:text-sm text-slime font-semibold uppercase tracking-widest mb-6">
            <span className="h-2 w-2 rounded-full bg-slime animate-pulse" />
            Open Year-Round · Montclair, CA
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl text-pumpkinLight animate-glow leading-none">
            Halloween Express
          </h1>
          <p className="mt-3 font-display text-2xl sm:text-4xl text-white/90 tracking-[0.15em]">
            INLAND EMPIRE
          </p>
          <p className="mt-6 text-base sm:text-lg text-white/70 max-w-2xl mx-auto">
            The Inland Empire&apos;s year-round Halloween superstore — costumes, decor, animated
            props, masks &amp; wigs. Halloween&apos;s coming... are you ready?
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-pumpkin px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-pumpkinLight transition shadow-xl shadow-pumpkin/40"
            >
              📍 Get Directions
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:border-pumpkin/60 transition"
            >
              📞 Call the Store
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:border-witch/60 transition"
            >
              📸 Follow @halloweenexpressinlandempire
            </a>
          </div>

          <div className="mt-14">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/40 mb-4">
              Countdown to Halloween
            </p>
            <Countdown />
          </div>
        </div>
      </section>

      {/* FOUND ON GOOGLE CALLOUT */}
      <section className="px-4 sm:px-6 py-16 border-t border-white/10 bg-inkSoft/40">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-white">
            Yep — we&apos;re officially on the map. 🗺️
          </h2>
          <p className="mt-3 text-white/60 max-w-xl mx-auto">
            Search &ldquo;Halloween Express Inland Empire&rdquo; on Google and this store shows up
            loud and clear — hours, directions, reviews, all of it.
          </p>

          <a
            href={GOOGLE_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 block mx-auto max-w-lg rounded-2xl bg-white text-ink text-left p-5 shadow-2xl hover:-translate-y-1 transition-transform"
          >
            <p className="text-[11px] text-gray-500 mb-1">google.com/search</p>
            <p className="text-[#1a0dab] text-lg font-medium leading-tight">
              Halloween Express Inland Empire
            </p>
            <p className="text-sm text-gray-700 mt-1">
              ★★★★★ 4.5 (102) · Costume store · Montclair, CA
            </p>
            <p className="text-sm text-gray-600 mt-1">
              {ADDRESS} · {PHONE_DISPLAY}
            </p>
            <p className="text-sm text-green-700 font-medium mt-2">Open · Closes 8 PM</p>
          </a>
        </div>
      </section>

      {/* STORE INFO */}
      <section className="px-4 sm:px-6 py-16 sm:py-20 border-t border-white/10">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-inkSoft/70 border border-white/10 p-6 card-glow">
              <h3 className="font-display text-2xl text-pumpkinLight mb-4">Visit the Store</h3>
              <p className="text-white/80 font-medium">{ADDRESS}</p>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-sm text-pumpkinLight hover:underline"
              >
                Get Directions →
              </a>

              <div className="mt-6">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex items-center gap-2 text-white/80 hover:text-white"
                >
                  📞 {PHONE_DISPLAY}
                </a>
              </div>

              <hr className="my-6 border-white/10" />

              <h4 className="text-sm uppercase tracking-widest text-white/40 mb-3">Store Hours</h4>
              <ul className="space-y-1.5">
                {HOURS.map((h) => (
                  <li key={h.day} className="flex items-center justify-between text-sm">
                    <span className="text-white/60">{h.day}</span>
                    <span
                      className={
                        h.hours === "Closed" ? "text-white/30" : "text-white/85 font-medium"
                      }
                    >
                      {h.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-white/10 card-glow min-h-[320px]">
            <iframe
              title="Halloween Express Inland Empire location map"
              src={MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="px-4 sm:px-6 py-16 sm:py-20 border-t border-white/10 bg-inkSoft/40">
        <div className="mx-auto max-w-6xl">
          <h3 className="font-display text-3xl sm:text-4xl text-center text-white mb-10">
            Don&apos;t just take our word for it 👻
          </h3>
          <div className="grid gap-6 sm:grid-cols-3">
            <a
              href={GOOGLE_SEARCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-inkSoft/70 border border-white/10 p-6 text-center hover:border-pumpkin/50 transition card-glow"
            >
              <p className="text-3xl font-bold text-pumpkinLight">4.5★</p>
              <p className="text-white/60 text-sm mt-1">102 Google Reviews</p>
            </a>
            <a
              href={YELP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-inkSoft/70 border border-white/10 p-6 text-center hover:border-pumpkin/50 transition card-glow"
            >
              <p className="text-3xl font-bold text-pumpkinLight">5.0★</p>
              <p className="text-white/60 text-sm mt-1">Yelp Reviews</p>
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-inkSoft/70 border border-white/10 p-6 text-center hover:border-witch/50 transition card-glow"
            >
              <p className="text-3xl font-bold text-pumpkinLight">4.2K+</p>
              <p className="text-white/60 text-sm mt-1">Instagram Followers</p>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-4 sm:px-6 py-10 border-t border-white/10">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Halloween Express Inland Empire · Montclair, CA</p>
          <p>
            An independently owned Halloween Express franchise ·{" "}
            <a
              href="https://www.halloweenexpress.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/70"
            >
              halloweenexpress.com
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
