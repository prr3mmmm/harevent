import { ArrowUpRight, ArrowRight } from "lucide-react";
import { eventCategories } from "../data/categories";

export default function EventCategories({ onSelect }) {
  return (
    <section
      id="event-categories"
      className="bg-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5">

        {/* Section heading */}

        <div className="mb-12 text-center">

          <p className="mb-3 text-sm font-semibold
            tracking-[0.2em] text-crimson">
            CELEBRATE YOUR WAY
          </p>

          <h2 className="font-heading text-4xl
            font-bold text-ink md:text-5xl">
            Explore Event Categories
          </h2>

          <div className="mx-auto mt-4 h-1
            w-16 rounded-full bg-gold" />

          <p className="mx-auto mt-5 max-w-2xl
            text-gray-600">
            From intimate gatherings to grand celebrations,
            find the perfect professionals for every occasion.
          </p>

        </div>

        {/* Event cards */}

        <div className="grid grid-cols-2 gap-4
          md:grid-cols-3 lg:gap-6">

          {eventCategories.map(event => (
            <button
              key={event.name}
              onClick={() => onSelect(event.name)}
              className="premium-card group relative
                aspect-[4/5] overflow-hidden rounded-3xl
                bg-maroon text-left shadow-soft"
            >

              <img
                src={event.image}
                alt={`${event.name} celebration`}
                loading="lazy"
                onError={e => {
                  e.currentTarget.style.display = "none";
                }}
                className="absolute inset-0 h-full w-full
                  object-cover transition duration-700
                  group-hover:scale-110"
              />

              {/* Image overlay */}

              <div className="absolute inset-0
                bg-gradient-to-t from-black/90
                via-black/25 to-transparent" />

              {/* Arrow icon */}

              <span className="absolute right-4 top-4
                rounded-full border border-white/40
                bg-white/20 p-2 text-white
                backdrop-blur-md transition
                group-hover:bg-crimson">

                <ArrowUpRight size={20} />

              </span>

              {/* Category information */}

              <div className="absolute bottom-0
                left-0 w-full p-4 text-white sm:p-7">

                <p className="mb-2 text-xs
                  font-medium tracking-widest
                  text-[#E8C98C]">
                  EXPLORE
                </p>

                <h3 className="font-heading text-xl
                  font-bold sm:text-3xl">
                  {event.name}
                </h3>

                <p className="mt-2 hidden text-sm
                  text-white/80 sm:block">
                  Discover perfect event professionals
                </p>

              </div>

            </button>
          ))}

        </div>

        {/* View all events */}

        <div className="mt-10 text-center">

          <button
            onClick={() => onSelect("All")}
            className="inline-flex items-center gap-3
              rounded-full bg-crimson px-8 py-4
              font-semibold text-white
              hover:bg-maroon"
          >
            View All Events
            <ArrowRight size={19} />
          </button>

        </div>

      </div>
    </section>
  );
}