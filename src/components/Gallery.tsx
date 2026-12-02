"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type Slide = { src: string; alt: string; width: number; height: number };

const isGif = (src: string) => src.endsWith(".gif");

/**
 * Carrusel de capturas: una imagen por vez, completa y con su proporción real.
 * Se navega con flechas, puntos, teclado (← →) o deslizando en pantallas táctiles.
 */
const Gallery = ({ slides }: { slides: Slide[] }) => {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const many = slides.length > 1;

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + slides.length) % slides.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }, [slides.length]);

  // Mantiene el índice sincronizado cuando se desliza con el dedo o el trackpad.
  useEffect(() => {
    const el = track.current;
    if (!el || !many) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [many]);

  // La altura del carrusel sigue la proporción de la imagen visible.
  const current = slides[index] ?? slides[0];

  return (
    <figure className="flex flex-col gap-4" aria-roledescription={many ? "carrusel" : undefined}>
      <div className="relative overflow-hidden rounded-[20px] border border-line bg-surface">
        <div
          ref={track}
          tabIndex={many ? 0 : -1}
          aria-label={many ? "Capturas del proyecto. Usá las flechas para navegar." : undefined}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
          }}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ aspectRatio: `${current.width} / ${current.height}` }}
        >
          {slides.map((s, i) => (
            <div
              key={s.src}
              className="relative h-full w-full shrink-0 snap-center"
              aria-hidden={many && i !== index}
              role={many ? "group" : undefined}
              aria-label={many ? `${i + 1} de ${slides.length}` : undefined}
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                priority={i === 0}
                sizes="(max-width: 1248px) 100vw, 1200px"
                unoptimized={isGif(s.src)}
                className="object-contain"
              />
            </div>
          ))}
        </div>

        {many && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Imagen anterior"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-primary/80 backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Imagen siguiente"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-primary/80 backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <figcaption className="text-sm text-subtle" aria-live="polite">
          {current.alt}
        </figcaption>
        {many && (
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-subtle">
              {index + 1} / {slides.length}
            </span>
            <div className="flex">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Ver imagen ${i + 1}`}
                  aria-current={i === index}
                  className="flex h-11 w-7 items-center justify-center"
                >
                  <span
                    className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-accent" : "w-2 bg-line-strong"}`}
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </figure>
  );
};

export default Gallery;
