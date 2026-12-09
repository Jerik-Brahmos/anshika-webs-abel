import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, Calendar, Cross, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { AmbientAudioToggle, AmbientPetalsLayer } from "@/components/ambient-effects";
import { ScrollDownCue, ScrollProgressBar, SectionScrollRail } from "@/components/smooth-scroll";
import {
  EnvelopeIntroOverlay,
  ExpandableCountdown,
  GoldOrnamentDivider,
  LineArtChampagneFlutes,
  LineArtChurch,
  MonogramCrest,
  RevealOnScroll,
  ScratchRevealCard,
  TornPaperEdge,
} from "@/components/wedding-invitation";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

const pageTitle = "Anshika with Abel · Wedding Invitation · 22 Dec 2026";
const pageDescription =
  "Join us by the grace of God to celebrate the Christian wedding of Anshika and Abel on Tuesday, December 22, 2026, in Bareilly.";

const churchMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Christ Methodist Church, Bareilly",
)}`;
const receptionMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Krishna Lawns, Bareilly",
)}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
    ],
  }),
  component: WeddingLandingPage,
});

function WeddingLandingPage() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [dateRevealed, setDateRevealed] = useState(false);
  const { progressBarRef, activeSection, scrollToSection, scrollToTop } = useSmoothScroll({
    enabled: envelopeOpened,
  });

  useEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    if (!envelopeOpened) {
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [envelopeOpened]);

  const handleOpenEnvelope = () => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
    setEnvelopeOpened(true);
    setMusicPlaying(true);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--floral-blush)] selection:text-[var(--deep-wine)]">
      {/* Full-Screen Tap-to-Open Overlay */}
      {!envelopeOpened && (
        <EnvelopeIntroOverlay
          onOpen={handleOpenEnvelope}
          onStartOpening={() => setMusicPlaying(true)}
        />
      )}

      {/* Smooth Scroll Progress & Chapter Navigation */}
      <ScrollProgressBar progressRef={progressBarRef} />
      <SectionScrollRail activeSection={activeSection} onSelect={scrollToSection} />

      {/* Persistent Global Ambient Layers */}
      <AmbientPetalsLayer />
      <AmbientAudioToggle isPlaying={musicPlaying} onToggle={() => setMusicPlaying((p) => !p)} />

      <main aria-label="Anshika and Abel's Christian wedding invitation">
        {/* SECTION 1: Editorial Invitation Spread */}
        <section
          className="relative isolate flex min-h-screen flex-col items-center justify-between overflow-hidden px-4 py-10 select-none sm:px-8 sm:py-14"
          id="hero"
        >
          <img
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-95"
            decoding="async"
            fetchPriority="high"
            src="/images/hero-bg.jpg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(249,246,238,0.88)_0%,rgba(249,246,238,0.6)_55%,rgba(249,246,238,0.2)_100%)]"
          />

          <div className="animate-hero-rise relative z-20 mx-auto my-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Monogram, Host, Couple & Parents */}
            <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
              <MonogramCrest className="h-24 w-24 sm:h-28 sm:w-28" />

              <blockquote className="mt-3 max-w-md border-l-2 border-[var(--gold)]/70 pl-4 text-left">
                <p className="font-serif text-xs italic leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
                  &ldquo;For I know the plans I have for you, declares the Lord, plans to prosper
                  you and not to harm you, plans to give you hope and a future&rdquo;
                </p>
                <footer className="font-serif mt-1 text-right text-xs italic text-[var(--antique-gold)]">
                  — Jeremiah 29:11
                </footer>
              </blockquote>

              <p className="font-serif mt-4 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
                With the blessings of Almighty God,
              </p>
              <p className="font-sans mt-1 text-[0.7rem] font-medium tracking-[0.22em] text-[var(--primary)] sm:text-xs">
                Mrs. Sunita S. Lal
              </p>

              <p className="font-serif mt-3 max-w-md text-xs italic leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
                Cordially request the pleasure of your presence at the wedding of her daughter
              </p>

              <h1 className="mt-3 flex flex-nowrap items-baseline justify-center gap-x-3.5 whitespace-nowrap text-[1.45rem] leading-[1.35] sm:gap-x-5 sm:text-[2.1rem] md:text-[2.5rem] lg:justify-start">
                <span className="font-couple-italic px-0.5 text-[var(--foreground)]">Anshika</span>
                <span className="font-couple-italic text-[1.1rem] text-[var(--gold)] sm:text-[1.6rem] md:text-[1.9rem]">
                  with
                </span>
                <span className="font-couple-italic px-0.5 text-[var(--foreground)]">Abel</span>
              </h1>

              <p className="font-serif mt-3 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
                (S/o Mrs. Savita &amp; Mr. Amit Frank)
              </p>
            </div>

            {/* Right Column: Framed Save-the-Date & Countdown Panel */}
            <div className="lg:col-span-5">
              <div className="relative flex flex-col items-center rounded-2xl border border-[var(--gold)]/50 bg-[var(--background)]/90 px-5 py-8 text-center shadow-[0_18px_45px_rgba(45,8,22,0.1)] backdrop-blur-sm sm:px-7 sm:py-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-xl border border-[var(--gold)]/25"
                />
                <GoldOrnamentDivider variant="heart" />
                <p className="font-caps mt-2 text-[0.65rem] font-medium tracking-[0.24em] text-[var(--foreground)] sm:text-xs">
                  which by the GRACE OF GOD will be solemnized on
                </p>
                <GoldOrnamentDivider className="mt-2" variant="heart" />

                <div className="mt-5 w-full">
                  <ScratchRevealCard
                    revealed={dateRevealed}
                    onReveal={() => setDateRevealed(true)}
                  />
                </div>

                <ExpandableCountdown revealed={dateRevealed} />
              </div>
            </div>
          </div>

          {/* Bottom Anchor */}
          <div className="relative z-20 flex flex-col items-center gap-2 pt-4 pb-2">
            <ScrollDownCue onClick={() => scrollToSection("schedule")} />
          </div>
        </section>

        {/* SECTION 2: Wedding Details — Alternating Editorial Panels */}
        <section
          aria-labelledby="wedding-heading"
          className="relative isolate overflow-hidden border-t border-[var(--gold)]/30 bg-[var(--background)] px-4 py-16 sm:py-24"
          id="schedule"
        >
          <div className="mx-auto max-w-5xl space-y-14">
            <RevealOnScroll className="text-center">
              <Calendar
                aria-hidden="true"
                className="mx-auto h-4 w-4 text-[var(--gold)]"
                strokeWidth={1.5}
              />
              <h2
                className="font-display mt-2 text-3xl font-medium tracking-[0.16em] text-[var(--primary)] uppercase md:text-4xl"
                id="wedding-heading"
              >
                Schedule of Events
              </h2>
              <GoldOrnamentDivider className="my-3" variant="heart" />
              <p className="font-caps text-xs tracking-[0.26em] text-[var(--foreground)] sm:text-sm">
                A Celebration of Love, Faith &amp; Forever
              </p>
            </RevealOnScroll>

            {/* Panel 1: Holy Matrimony (Details Left, Church Illustration Right) */}
            <RevealOnScroll>
              <div className="grid items-center gap-8 rounded-2xl border border-[var(--gold)]/40 bg-[var(--band-blush)]/60 p-7 sm:p-10 md:grid-cols-12">
                <div className="flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left">
                  <div className="inline-flex items-center gap-2 text-[var(--antique-gold)]">
                    <Cross aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                    <span className="font-caps text-[0.65rem] tracking-[0.24em]">
                      22nd December, 2026
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-4xl font-normal tracking-tight text-[var(--primary)] sm:text-5xl">
                    Holy Matrimony
                  </h3>
                  <p className="font-caps mt-2 text-sm font-semibold tracking-[0.24em] text-[var(--foreground)]">
                    — 4:00 PM —
                  </p>
                  <GoldOrnamentDivider className="my-4 md:mx-0" variant="diamond" />
                  <p className="font-script text-2xl text-[var(--antique-gold)]">Venue:</p>
                  <a
                    aria-label="Open Christ Methodist Church, Bareilly in Google Maps"
                    className="font-display mt-1 inline-flex items-center gap-1.5 text-xl font-semibold text-[var(--primary)] underline decoration-[var(--gold)]/65 underline-offset-4 transition-colors hover:text-[var(--deep-wine)] sm:text-2xl"
                    href={churchMapUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <MapPin aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" />
                    <span>Christ Methodist Church, Bareilly</span>
                  </a>
                </div>

                <div className="flex justify-center md:col-span-5">
                  <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[var(--gold)]/45 bg-[var(--background)] p-6 shadow-sm sm:h-56 sm:w-56">
                    <LineArtChurch className="h-28 w-28 sm:h-32 sm:w-32" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            {/* Panel 2: Reception (Floral Backdrop Left, Details Right) */}
            <RevealOnScroll>
              <div
                className="grid items-center gap-8 overflow-hidden rounded-2xl border border-[var(--gold)]/45 bg-[#2b1019] p-7 text-[var(--background)] shadow-lg sm:p-10 md:grid-cols-12"
                id="reception"
              >
                <div className="relative flex justify-center md:col-span-5">
                  <div className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border border-[var(--gold)]/55 bg-[var(--background)]/95 p-6 shadow-md sm:h-56 sm:w-56">
                    <LineArtChampagneFlutes className="h-24 w-24" />
                  </div>
                </div>

                <div className="flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left">
                  <span className="font-caps text-[0.65rem] tracking-[0.24em] text-[#E4C998]">
                    22nd December, 2026
                  </span>
                  <h3
                    className="font-display mt-2 text-4xl font-normal tracking-tight text-[#FAF6F0] sm:text-5xl"
                    id="reception-heading"
                  >
                    Reception
                  </h3>
                  <p className="font-sans mt-2 text-xs font-semibold tracking-[0.24em] text-[#FAF6F0]/90 sm:text-sm">
                    — 6:00 PM Onwards —
                  </p>
                  <GoldOrnamentDivider className="my-4 md:mx-0" variant="fleuron" />
                  <p className="font-caps text-[0.65rem] tracking-[0.24em] text-[#E4C998]">
                    Venue:
                  </p>
                  <a
                    aria-label="Open Krishna Lawns, Bareilly in Google Maps"
                    className="font-display mt-1 inline-flex items-center gap-1.5 text-xl font-semibold text-[#FAF6F0] underline decoration-[#E4C998]/70 underline-offset-4 transition-colors hover:text-[#E4C998] sm:text-2xl"
                    href={receptionMapUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <MapPin aria-hidden="true" className="h-4 w-4 text-[#E4C998]" />
                    <span>Krishna Lawns, Bareilly</span>
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* SECTION 3: Dedicated Family & Remembrance Sanctuary */}
        <section
          aria-label="Family Remembrance"
          className="relative isolate overflow-hidden border-t border-[var(--gold)]/30 bg-[var(--band-blush)]/70 px-4 py-14 text-center sm:py-20"
          id="remembrance"
        >
          <RevealOnScroll className="mx-auto max-w-2xl rounded-2xl border border-[var(--gold)]/45 bg-[var(--background)]/90 px-6 py-10 shadow-sm sm:px-10">
            <GoldOrnamentDivider variant="heart" />
            <p className="font-serif mt-4 text-sm italic leading-relaxed text-[var(--foreground)]/85 sm:text-base">
              With grateful hearts, we remember and cherish our beloved.
            </p>
            <div className="font-sans mt-4 space-y-1 text-xs font-medium tracking-[0.16em] text-[var(--primary)] sm:text-sm">
              <p>Late Mr. Shyam Lal</p>
              <p>Late Mrs. Rani S. Lal</p>
              <p>Late Mr. Sunil Kumar S. Lal</p>
            </div>
            <p className="font-serif mt-4 text-xs italic leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
              Their love, guidance and blessings continue to inspire us always.
            </p>
            <GoldOrnamentDivider className="mt-4" variant="heart" />
          </RevealOnScroll>
        </section>

        {/* Bottom Footer: RSVP & Back to Top */}
        <footer
          aria-label="RSVP contacts"
          className="relative z-20 border-t border-[var(--gold)]/30 bg-[var(--background)] px-4 py-12 text-center sm:py-16"
          id="rsvp"
        >
          <div className="mx-auto flex max-w-md flex-col items-center">
            <p className="font-caps text-xs font-semibold tracking-[0.28em] text-[var(--antique-gold)]">
              RSVP
            </p>
            <p className="font-sans mt-2 text-xs font-medium tracking-[0.16em] text-[var(--foreground)]/90 sm:text-sm">
              Mrs. Sunita S. Lal
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center">
              <a
                className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/45 bg-[#fdfbf7] px-5 py-2 text-sm font-medium tracking-wide text-[var(--primary)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--primary)] hover:text-[var(--deep-wine)] sm:text-base"
                href="tel:+918979242277"
              >
                <Phone aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" />
                <span>+91 8979242277</span>
              </a>
            </div>

            <a
              aria-label="Scroll back to top"
              className="font-caps mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/45 bg-[#fdfbf7] px-5 py-2 text-[0.62rem] tracking-[0.2em] text-[var(--antique-gold)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--primary)] hover:text-[var(--primary)]"
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
                window.history.replaceState(null, "", "#hero");
              }}
            >
              <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
