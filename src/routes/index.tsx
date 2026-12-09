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
        {/* SECTION 1: Hero, Scratch-to-Reveal Save the Date & Expandable Countdown */}
        <section
          className="relative isolate flex min-h-screen flex-col items-center justify-between overflow-hidden px-4 py-8 text-center select-none sm:py-10"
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
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(249,246,238,0.82)_0%,rgba(249,246,238,0.45)_52%,rgba(249,246,238,0.08)_100%)]"
          />

          {/* Top Monogram & Bible Verse */}
          <div className="animate-hero-rise relative z-20 pt-1">
            <MonogramCrest className="h-24 w-24 sm:h-28 sm:w-28" />
            <p className="font-serif mx-auto mt-2 max-w-md text-xs italic leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
              &ldquo;For I know the plans I have for you, declares the Lord, plans to prosper you
              and not to harm you, plans to give you hope and a future&rdquo;
              <span className="mt-1 block text-right text-[var(--antique-gold)]">
                — Jeremiah 29:11
              </span>
            </p>
          </div>

          {/* Center Arched Cathedral Invitation Card */}
          <div className="animate-hero-rise relative z-20 my-auto w-full max-w-2xl py-4">
            <div className="relative mx-auto flex flex-col items-center rounded-t-[110px] rounded-b-2xl border border-[var(--gold)]/50 bg-[var(--background)]/85 px-5 pt-10 pb-8 shadow-[0_20px_50px_rgba(45,8,22,0.12)] backdrop-blur-sm sm:rounded-t-[150px] sm:px-10 sm:pt-12 sm:pb-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 rounded-t-[102px] rounded-b-xl border border-[var(--gold)]/30 sm:inset-3 sm:rounded-t-[140px]"
              />

              <p className="font-serif text-xs italic text-[var(--foreground)]/85 sm:text-sm">
                With the blessings of Almighty God,
              </p>
              <p className="font-sans mt-1 text-[0.65rem] font-medium tracking-[0.22em] text-[var(--primary)] sm:text-xs">
                Mrs. Sunita S. Lal
              </p>

              <p className="font-serif mt-3 max-w-md text-xs italic text-[var(--foreground)]/80 sm:text-sm">
                Cordially request the pleasure of your presence at the wedding of her daughter
              </p>

              <h1 className="mt-2 flex flex-nowrap items-baseline justify-center gap-x-3.5 whitespace-nowrap px-4 text-[1.35rem] leading-[1.35] sm:gap-x-5 sm:text-[2rem] md:text-[2.4rem]">
                <span className="font-couple-italic px-0.5 text-[var(--foreground)]">Anshika</span>
                <span className="font-couple-italic text-[1.05rem] text-[var(--gold)] sm:text-[1.5rem] md:text-[1.8rem]">
                  with
                </span>
                <span className="font-couple-italic px-0.5 text-[var(--foreground)]">Abel</span>
              </h1>

              <p className="font-serif mt-3 text-xs italic text-[var(--foreground)]/85 sm:text-sm">
                (S/o Mrs. Savita &amp; Mr. Amit Frank)
              </p>

              <div className="mt-3 flex w-full flex-col items-center gap-2">
                <GoldOrnamentDivider variant="heart" />
                <p className="font-caps text-[0.65rem] font-medium tracking-[0.24em] text-[var(--foreground)] sm:text-xs">
                  which by the GRACE OF GOD will be solemnized on
                </p>
                <GoldOrnamentDivider variant="heart" />
              </div>

              <div className="mt-5 w-full">
                <ScratchRevealCard revealed={dateRevealed} onReveal={() => setDateRevealed(true)} />
              </div>

              <ExpandableCountdown revealed={dateRevealed} />
            </div>
          </div>

          {/* Bottom Anchor */}
          <div className="relative z-20 flex flex-col items-center gap-2 pb-2">
            <ScrollDownCue onClick={() => scrollToSection("schedule")} />
          </div>
        </section>

        {/* SECTION 2: Schedule of Events — Split Editorial Spread */}
        <section
          aria-labelledby="wedding-heading"
          className="relative isolate overflow-hidden border-t border-[var(--gold)]/30 bg-gradient-to-b from-[var(--background)] via-[var(--band-blush)]/75 to-[var(--band-blush)] px-4 py-16 sm:py-24"
          id="schedule"
        >
          <div className="mx-auto max-w-5xl">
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

            <div className="mt-12 grid items-center gap-8 md:grid-cols-2 md:gap-12">
              {/* Left Column: Sanctuary Vignette */}
              <RevealOnScroll className="flex justify-center">
                <div className="relative flex w-full max-w-[320px] flex-col items-center rounded-t-[140px] rounded-b-2xl border border-[var(--gold)]/45 bg-[var(--background)]/90 px-6 py-10 text-center shadow-[0_14px_38px_rgba(92,16,32,0.08)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-t-[130px] rounded-b-xl border border-[var(--gold)]/25"
                  />
                  <Cross
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--gold)]"
                    strokeWidth={1.5}
                  />
                  <LineArtChurch className="my-4 h-28 w-28 sm:h-32 sm:w-32" />
                  <p className="font-display text-3xl font-normal tracking-tight text-[var(--primary)] sm:text-4xl">
                    Holy Matrimony
                  </p>
                  <GoldOrnamentDivider className="mt-3" variant="fleuron" />
                </div>
              </RevealOnScroll>

              {/* Right Column: Ceremony Details */}
              <RevealOnScroll className="flex flex-col items-center text-center md:items-start md:text-left">
                <span className="font-caps rounded-full border border-[var(--gold)]/45 bg-[var(--background)]/80 px-4 py-1 text-[0.65rem] tracking-[0.24em] text-[var(--antique-gold)]">
                  The Ceremony
                </span>
                <h3 className="font-sans mt-4 text-base font-semibold tracking-[0.24em] text-[var(--foreground)] sm:text-lg">
                  22nd December, 2026
                </h3>
                <p className="font-caps mt-2 text-sm font-semibold tracking-[0.24em] text-[var(--primary)] sm:text-base">
                  — 4:00 PM —
                </p>

                <GoldOrnamentDivider className="my-5 md:mx-0" variant="diamond" />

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
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* SECTION 3: The Reception — Medallion & Wide Parchment Plaque */}
        <section
          aria-labelledby="reception-heading"
          className="relative isolate overflow-hidden border-t border-[var(--gold)]/35 bg-[#2b1019]"
          id="reception"
        >
          <div className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-20 sm:py-28">
            <img
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center"
              decoding="async"
              src="/images/reception-bg.jpg"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-[#240a12]/45"
            />

            <RevealOnScroll className="relative z-20 w-full max-w-2xl">
              <div className="relative flex flex-col items-center gap-6 rounded-2xl border border-[var(--gold)]/50 bg-[var(--background)]/95 px-7 py-10 text-center shadow-[0_24px_60px_rgba(16,3,8,0.45)] sm:flex-row sm:px-10 sm:py-10 sm:text-left">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-xl border border-[var(--gold)]/30"
                />

                {/* Medallion Crest */}
                <div className="relative z-10 flex shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/55 bg-[#fdfbf7] p-5 shadow-md">
                  <LineArtChampagneFlutes className="h-20 w-20" />
                </div>

                {/* Reception Details */}
                <div className="relative z-10 flex flex-1 flex-col items-center sm:items-start">
                  <p className="font-sans text-xs font-semibold tracking-[0.26em] text-[var(--foreground)] sm:text-sm">
                    22nd December, 2026
                  </p>
                  <h2
                    className="font-display mt-1 text-4xl font-normal tracking-tight text-[var(--primary)] sm:text-5xl"
                    id="reception-heading"
                  >
                    Reception
                  </h2>
                  <p className="font-sans mt-2 text-xs font-semibold tracking-[0.24em] text-[var(--foreground)] sm:text-sm">
                    — 6:00 PM Onwards —
                  </p>

                  <GoldOrnamentDivider className="my-3 sm:mx-0" variant="fleuron" />

                  <p className="font-caps text-[0.65rem] tracking-[0.24em] text-[var(--antique-gold)]">
                    Venue:
                  </p>
                  <a
                    aria-label="Open Krishna Lawns, Bareilly in Google Maps"
                    className="font-display mt-1 inline-flex items-center gap-1.5 text-xl font-semibold text-[var(--primary)] underline decoration-[var(--gold)]/65 underline-offset-4 transition-colors hover:text-[var(--deep-wine)]"
                    href={receptionMapUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <MapPin aria-hidden="true" className="h-4 w-4 text-[var(--gold)]" />
                    <span>Krishna Lawns, Bareilly</span>
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Bottom Footer: Diptych Memorial & RSVP + Back to Top */}
        <footer
          aria-label="RSVP contacts"
          className="relative z-20 border-t border-[var(--gold)]/30 bg-[var(--background)] px-4 py-14 text-center sm:py-16"
          id="rsvp"
        >
          <div className="mx-auto max-w-3xl">
            <div className="grid gap-8 md:grid-cols-2 md:divide-x md:divide-[var(--gold)]/30">
              {/* Left: Memorial Tribute */}
              <div className="flex flex-col items-center justify-center gap-2 px-4">
                <GoldOrnamentDivider variant="heart" />
                <p className="font-serif text-xs italic leading-relaxed text-[var(--foreground)]/85 sm:text-sm">
                  With grateful hearts, we remember and cherish our beloved.
                </p>
                <div className="font-sans space-y-0.5 text-xs font-medium tracking-[0.14em] text-[var(--primary)] sm:text-sm">
                  <p>Late Mr. Shyam Lal</p>
                  <p>Late Mrs. Rani S. Lal</p>
                  <p>Late Mr. Sunil Kumar S. Lal</p>
                </div>
                <p className="font-serif mt-1 text-xs italic leading-relaxed text-[var(--foreground)]/80 sm:text-sm">
                  Their love, guidance and blessings continue to inspire us always.
                </p>
              </div>

              {/* Right: RSVP */}
              <div className="flex flex-col items-center justify-center px-4">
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
              </div>
            </div>

            <a
              aria-label="Scroll back to top"
              className="font-caps mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/45 bg-[#fdfbf7] px-5 py-2 text-[0.62rem] tracking-[0.2em] text-[var(--antique-gold)] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[var(--primary)] hover:text-[var(--primary)]"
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
