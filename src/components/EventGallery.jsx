import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { eventCategories } from "../data/categories";

const gallery = eventCategories
  .filter(event => event.image)
  .map(event => ({
    title: event.name,
    category: event.name,
    image: event.image
  }));

export default function EventGallery() {

  const [active, setActive] = useState("All");

  const categories = [
    "All",
    ...new Set(gallery.map(item => item.category))
  ];

  const visible = active === "All"
    ? gallery
    : gallery.filter(item =>
        item.category === active
      );

  return (
    <section
      id="event-gallery"
      className="bg-cream py-16 sm:py-24"
    >

      <div className="mx-auto max-w-7xl px-5">

        {/* Section heading */}

        <div className="mb-10 text-center">

          <p className="mb-3 text-sm font-semibold
            tracking-[0.2em] text-crimson">
            MOMENTS WORTH REMEMBERING
          </p>

          <h2 className="font-heading text-4xl
            font-bold text-ink md:text-5xl">
            Celebration Gallery
          </h2>

          <div className="mx-auto mt-4 h-1
            w-16 rounded-full bg-gold" />

          <p className="mx-auto mt-5 max-w-xl
            text-gray-600">
            Discover beautiful ideas and inspiration
            for your next celebration.
          </p>

        </div>

        {/* Gallery filters */}

        <div className="mb-10 flex flex-wrap
          justify-center gap-3">

          {categories.map(category => (

            <button
              key={category}
              aria-pressed={active === category}
              onClick={() => setActive(category)}
              className={`rounded-full border
                border-crimson px-5 py-2
                text-sm font-medium transition ${
                  active === category
                    ? "bg-crimson text-white"
                    : "bg-white text-crimson hover:bg-blush"
                }`}
            >

              {category}

            </button>

          ))}

        </div>

        {/* Gallery images */}

        <div className="grid gap-5
          sm:grid-cols-2 lg:grid-cols-3">

          {visible.map(item => (

            <figure
              key={item.title}
              className="premium-card group relative
                aspect-[4/3] overflow-hidden
                rounded-3xl bg-maroon shadow-soft"
            >

              <img
                src={item.image}
                alt={`${item.title} inspiration`}
                loading="lazy"
                className="h-full w-full object-cover
                  transition duration-700
                  group-hover:scale-110"
                onError={e => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="absolute inset-0
                bg-gradient-to-t from-black/80
                via-transparent to-transparent" />

              <figcaption className="absolute bottom-0
                left-0 w-full p-6 text-white">

                <p className="mb-2 text-xs
                  tracking-widest text-[#E8C98C]">
                  EVENT INSPIRATION
                </p>

                <h3 className="font-heading
                  text-2xl font-bold">
                  {item.title}
                </h3>

              </figcaption>

              <a
                href={item.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${item.title} photograph`}
                className="absolute right-4 top-4
                  rounded-full bg-white/90 p-3
                  text-crimson shadow
                  hover:bg-white"
              >
                <ArrowUpRight size={20} />
              </a>

            </figure>

          ))}

        </div>

        <p className="mt-8 text-center
          text-xs text-gray-500">
          Inspiration photographs for event planning.
        </p>

      </div>
    </section>
  );
}