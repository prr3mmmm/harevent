import { useState, useEffect } from "react";
import {
  ArrowRight,
  PlayCircle,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play
} from "lucide-react";

import SearchFilter from "./SearchFilter";
import { eventCategories } from "../data/categories";

const slides = eventCategories
  .filter(event => event.image)
  .map(event => ({
    image: event.image,
    name: event.name
  }));

export default function Hero({
  filters,
  setFilters,
  onSearch
}) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  );

  useEffect(() => {
    if (!playing || slides.length < 2) return;

    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [playing]);

  const nextSlide = () => {
    setActive(prev => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setActive(prev =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <section id="home" className="bg-cream pb-12">

      {/* Cinematic background */}

      <div className="relative min-h-[560px] md:min-h-[650px]
        overflow-hidden bg-maroon">

        {slides.map((slide, index) => (
          <img
            key={slide.name}
            src={slide.image}
            alt=""
            className={`absolute inset-0 h-full w-full
              object-cover transition-opacity duration-1000
              ${active === index
                ? "opacity-100"
                : "opacity-0"}`}
          />
        ))}

        {/* Dark background overlay */}

        <div className="absolute inset-0
          bg-gradient-to-r from-black/80
          via-black/55 to-black/40" />

        {/* Main hero content */}

        <div className="relative z-10 mx-auto flex
          min-h-[560px] md:min-h-[650px] max-w-7xl flex-col
          items-center justify-center px-6
          pb-24 pt-16 text-center text-white">

          <span className="mb-6 rounded-full
            border border-white/30 bg-white/10
            px-5 py-2 text-xs font-medium
            tracking-[0.2em] backdrop-blur-md">
            PLAN • CONNECT • CELEBRATE
          </span>

          <h1 className="max-w-4xl font-heading
            text-4xl font-bold leading-tight
            sm:text-6xl lg:text-7xl">

            Make Every Moment

            <span className="mt-3 block
              italic text-[#E8C98C]">
              Unforgettable.
            </span>

          </h1>

          <p className="mt-6 max-w-2xl
            text-base leading-8 text-white/90
            md:text-lg">

            Discover beautiful venues, talented vendors
            and extraordinary experiences for every
            special occasion.

          </p>

          {/* Hero buttons */}

          <div className="mt-9 flex flex-wrap
            justify-center gap-4">

            <a
              href="#vendor-results"
              className="flex items-center gap-2
                rounded-full bg-crimson px-7 py-4
                font-semibold text-white shadow-lg
                hover:bg-maroon"
            >
              Explore Vendors
              <ArrowRight size={19} />
            </a>

            <a
              href="#how-it-works"
              className="flex items-center gap-2
                rounded-full border border-white/60
                bg-white/10 px-7 py-4 font-semibold
                text-white backdrop-blur-md
                hover:bg-white/20"
            >
              <PlayCircle size={20} />
              How It Works
            </a>

          </div>

          {/* Current slide name */}

          <p className="mt-8 text-sm
            font-medium tracking-widest text-white/80">
            {slides[active]?.name}
          </p>

        </div>

        {/* Slideshow controls */}

        {slides.length > 1 && (
          <div className="absolute bottom-16 left-1/2
            z-20 flex -translate-x-1/2
            items-center gap-1 sm:gap-3">

            <button
              onClick={previousSlide}
              aria-label="Previous slide"
              className="rounded-full bg-white/20
                p-2 text-white hover:bg-white/40"
            >
              <ChevronLeft size={20} />
            </button>

            {slides.map((slide, index) => (
              <button
                key={slide.name}
                onClick={() => setActive(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-pressed={active === index}
                className="flex h-8 w-7
                  items-center justify-center"
              >
                <span
                  className={`h-2 rounded-full transition-all
                    ${active === index
                      ? "w-7 bg-white"
                      : "w-2 bg-white/50"}`}
                />
              </button>
            ))}

            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="rounded-full bg-white/20
                p-2 text-white hover:bg-white/40"
            >
              <ChevronRight size={20} />
            </button>

            <button
              onClick={() => setPlaying(!playing)}
              aria-label={playing
                ? "Pause slideshow"
                : "Play slideshow"}
              className="rounded-full bg-white/20
                p-2 text-white hover:bg-white/40"
            >
              {playing
                ? <Pause size={18} />
                : <Play size={18} />}
            </button>

          </div>
        )}

      </div>

      {/* Existing search filter */}

      <div className="relative z-30 mx-auto
        -mt-9 max-w-6xl px-4">

        <SearchFilter
          filters={filters}
          setFilters={setFilters}
          onSearch={onSearch}
        />

      </div>

    </section>
  );
}