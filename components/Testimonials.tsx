"use client";

import { useEffect, useRef, useState } from "react";

type Testimonial = {
  /** One string per paragraph. */
  paragraphs: readonly string[];
  author: string;
};

const kompletTestimonials: readonly Testimonial[] = [
  {
    paragraphs: [
      "Jeg forudbestilte Komplet med det samme, jeg hørte, at der var en ny grundbog på vej til DU2.6 skrevet af de samme forfattere, som står bag den solide Fokus-serie. Jeg er meget begejstret over, at der endelig er kommet en lærebog til dét niveau.",
    ],
    author:
      "Anita Holm Thomsen Luciano, sprogkonsulent, UCplus Sprogcenter København",
  },
  {
    paragraphs: [
      "Komplet tager de velkendte DU2-emner og løfter dem op på modul 6-niveau. Bogen er inviterende og let tilgængelig for kursisterne. Der er et implicit fokus på læsestrategier, som træner kursisterne til at blive opmærksomme læsere.",
      "Stor anbefaling herfra.",
    ],
    author:
      "Charlotte Mathilda Sørensen, sprogkonsulent, UCplus Sprogcenter København",
  },
  {
    paragraphs: [
      "Komplet er direkte anvendelig og let forståelig for kursisterne i sin tilgang og giver gode strategier til de forskellige delelementer i PD2-eksamen. De levende farver og billeder i Komplet gør samtidig bogen visuelt indbydende, så man får lyst til at gå i gang med materialet.",
    ],
    author:
      "Anita Holm Thomsen Luciano, sprogkonsulent, UCplus Sprogcenter København",
  },
  {
    paragraphs: [
      "Komplet har en bred variation af gode opgavetyper, der skærper kursisternes blik på egne besvarelser, både i læsning og skrivning, og jeg oplever kursister lykkes med at integrere opmærksomheden og bliver skarpere i deres besvarelser. Desuden gode samtalespil med relevante spørgsmål inden for gængse delprøve 2-emner.",
    ],
    author:
      "Charlotte Mathilda Sørensen, sprogkonsulent, UCplus Sprogcenter København",
  },
  {
    paragraphs: [
      "Bogens opbygning og layout lægger sig tæt op ad Fokus-serien, hvilket gør den til en oplagt og naturlig fortsættelse og afslutning af danskuddannelsen.",
      "Jeg er stor fan og anbefaler Komplet på det varmeste!",
    ],
    author:
      "Anita Holm Thomsen Luciano, sprogkonsulent, UCplus Sprogcenter København",
  },
];

const facetTestimonials: readonly Testimonial[] = [
  {
    paragraphs: [
      "Vi har hos AB Danish brugt Facet og finder materialet meget brugbart og gennemarbejdet. Det er endt med at blive vores foretrukne materiale, når vi skal klargøre studerende til Prøve i Dansk 3 eller undervise studerende på et tilsvarende niveau.",
    ],
    author: "Mikkel Ahlburg, CEO, AB Danish",
  },
  {
    paragraphs: [
      "Facet er en god bog til PD3, fordi den passer godt til det niveau, man har, når man skal træne til PD3. Den har forholdsvis simple layouts, men samtidig kompleks teori om blandt andet dansk syntaks og ordstilling, som ellers er spredt ud over mange forskellige bøger. I Facet er det samlet på nogle få sider.",
    ],
    author: "Carina Jørgensen, danskunderviser, AB Danish",
  },
  {
    paragraphs: [
      "Facet gennemgår de forskellige prøveformer og forklarer dem på en meget pædagogisk måde. Derudover giver bogen blandt andet gode muligheder for at arbejde med lytteøvelser og mundtligt dansk.",
    ],
    author: "Mikkel Ahlburg, CEO, AB Danish",
  },
  {
    paragraphs: [
      "Facet har gode opgaver, som udfordrer eleven på de måder, man har behov for at blive udfordret, når man træner til PD3. Det er derfor en meget kompakt bog med meget relevant stof samlet på forholdsvis lidt plads.",
    ],
    author: "Carina Jørgensen, danskunderviser, AB Danish",
  },
  {
    paragraphs: [
      "En af Facets store styrker er efter min mening, at den ikke kun træner den studerende i at bestå en bestemt prøve. De forskellige temaer og opgaver giver samtidig mulighed for at udvide ordforrådet, arbejde med grammatik og blive bedre til at formulere og argumentere for egne synspunkter på dansk.",
    ],
    author: "Mikkel Ahlburg, CEO, AB Danish",
  },
  {
    paragraphs: [
      "Facet er designet med farver og billeder, så den ikke bliver for tør, hvilket andre bøger godt kan blive. Man har lyst til at arbejde med Facet, fordi den har flotte farver og visuelt er interessant at se på.",
    ],
    author: "Carina Jørgensen, danskunderviser, AB Danish",
  },
];

const AUTOPLAY_MS = 8000;

// Full class names so Tailwind picks them up.
const bubbleColors = {
  orange: { bubble: "bg-orange", tail: "border-t-orange" },
  ditBlue: { bubble: "bg-ditBlue", tail: "border-t-ditBlue" },
} as const;

function scrollToSlide(
  track: HTMLDivElement | null,
  index: number,
  behavior?: ScrollBehavior,
) {
  track?.scrollTo({ left: index * track.clientWidth, behavior });
}

function TestimonialCarousel({
  book,
  testimonials,
  color,
  autoplayDelayMs = 0,
}: {
  book: string;
  testimonials: readonly Testimonial[];
  color: keyof typeof bubbleColors;
  /** Extra delay before the first auto-advance, so side-by-side carousels don't flip in sync. */
  autoplayDelayMs?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hasAdvanced, setHasAdvanced] = useState(false);

  useEffect(() => {
    if (paused) return;
    const next = (active + 1) % testimonials.length;
    // Jump when wrapping to the start, so it doesn't flick back through every quote.
    const timer = setTimeout(
      () => {
        setHasAdvanced(true);
        scrollToSlide(
          trackRef.current,
          next,
          next === 0 ? "instant" : undefined,
        );
      },
      AUTOPLAY_MS + (hasAdvanced ? 0 : autoplayDelayMs),
    );
    return () => clearTimeout(timer);
  }, [active, paused, hasAdvanced, autoplayDelayMs, testimonials.length]);

  const updateActive = () => {
    const track = trackRef.current;
    if (track) setActive(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <div className="min-w-0">
      <h2 className="text-2xl lg:text-3xl mb-4 md:mb-6">
        Det siger brugerne om {book}:
      </h2>

      <div
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className={`${bubbleColors[color].bubble} relative rounded-xl text-white p-4 sm:p-6`}
      >
        <div
          ref={trackRef}
          onScroll={updateActive}
          className="flex overflow-x-auto snap-x snap-mandatory motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map(({ paragraphs, author }) => (
            <figure
              key={paragraphs[0]}
              className="flex w-full shrink-0 snap-start flex-col"
            >
              <blockquote className="flex-1 space-y-3 italic leading-relaxed">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </blockquote>
              <figcaption className="mt-4 text-sm">{author}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-3 flex justify-center md:justify-end">
          {testimonials.map(({ paragraphs }, index) => (
            <button
              key={paragraphs[0]}
              type="button"
              aria-label={`Vis citat ${index + 1} om ${book}`}
              aria-current={index === active}
              onClick={() => scrollToSlide(trackRef.current, index)}
              className="flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`h-3 w-3 rounded-full border-2 border-white ${
                  index === active ? "bg-white" : ""
                }`}
              />
            </button>
          ))}
        </div>

        <span
          aria-hidden
          className={`absolute left-12 top-full hidden md:block h-0 w-0 border-t-[34px] border-r-[44px] ${bubbleColors[color].tail} border-r-transparent`}
        />
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 max-w-7xl mx-auto mb-16 md:mb-20">
      <TestimonialCarousel
        book="Komplet"
        testimonials={kompletTestimonials}
        color="orange"
      />
      <TestimonialCarousel
        book="Facet"
        testimonials={facetTestimonials}
        color="ditBlue"
        autoplayDelayMs={AUTOPLAY_MS / 2}
      />
    </section>
  );
}
