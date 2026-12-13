import { useState } from "react";

import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

// Demonstration content only.
// Replace with genuine customer reviews before launch.

const testimonials = [
  {
    name: "Sample Customer 1",
    initials: "SC",
    event: "Wedding",
    city: "Pune",
    rating: 5,
    comment: "The event planner makes it easy to compare vendors and explore options within a budget."
  },
  {
    name: "Sample Customer 2",
    initials: "SC",
    event: "Birthday Party",
    city: "Mumbai",
    rating: 5,
    comment: "The category filters and favourite buttons help simplify the planning process."
  },
  {
    name: "Sample Customer 3",
    initials: "SC",
    event: "Corporate Event",
    city: "Bengaluru",
    rating: 4,
    comment: "The vendor cards provide useful information about locations, services and starting prices."
  }
];

export default function Testimonials() {

  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent(previous =>
      (previous + 1) % testimonials.length
    );
  };

  const previous = () => {
    setCurrent(index =>
      (index - 1 + testimonials.length)
        % testimonials.length
    );
  };

  const visible = testimonials.map(
    (_, index) =>
      testimonials[
        (current + index) % testimonials.length
      ]
  );

  return (
    <section
      id="testimonials"
      className="bg-white py-16 sm:py-24"
    >

      <div className="mx-auto max-w-7xl px-5">

        <div className="mb-12 text-center">

          <p className="mb-3 text-sm font-semibold
            tracking-[0.2em] text-crimson">
            CELEBRATION STORIES
          </p>

          <h2 className="font-heading text-4xl
            font-bold text-ink md:text-5xl">
            Customer Testimonials
          </h2>

          <div className="mx-auto mt-4 h-1
            w-16 rounded-full bg-gold" />

          <p className="mt-5 text-gray-600">
            A preview of our customer feedback experience.
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Demonstration testimonials — not actual reviews.
          </p>

        </div>

        <div className="grid gap-6
          md:grid-cols-2 lg:grid-cols-3">

          {visible.map((item, index) => (

            <article
              key={item.name}
              className={`premium-card flex-col
                rounded-3xl border border-rose-100
                bg-cream p-8 shadow-soft ${
                  index === 0
                    ? "flex"
                    : index === 1
                      ? "hidden md:flex"
                      : "hidden lg:flex"
                }`}
            >

              <Quote
                size={42}
                className="mb-5 text-gold"
              />

              <div className="mb-5 flex gap-1"
                aria-label={`${item.rating} out of 5 stars`}>

                {Array.from(
                  { length: 5 },
                  (_, star) => (

                    <Star
                      key={star}
                      size={18}
                      color="#C6A15B"
                      fill={star < item.rating
                        ? "#C6A15B"
                        : "none"}
                    />

                  )
                )}

              </div>

              <p className="mb-7 flex-1
                text-sm italic leading-8
                text-gray-600">

                "{item.comment}"

              </p>

              <div className="flex items-center
                gap-4 border-t border-rose-100
                pt-5">

                <div className="flex h-14 w-14
                  shrink-0 items-center justify-center
                  rounded-full bg-blush font-bold
                  text-crimson">

                  {item.initials}

                </div>

                <div>

                  <h3 className="font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-xs text-gray-500">
                    {item.event} · {item.city}
                  </p>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* Carousel controls */}

        <div className="mt-10 flex items-center
          justify-center gap-4">

          <button
            onClick={previous}
            aria-label="Previous testimonial"
            className="rounded-full border
              border-crimson p-3 text-crimson
              hover:bg-blush"
          >
            <ChevronLeft size={22} />
          </button>

          {testimonials.map((item, index) => (

            <button
              key={item.name}
              onClick={() => setCurrent(index)}
              aria-label={`Show testimonial ${index + 1}`}
              aria-pressed={current === index}
              className={`h-3 rounded-full
                transition-all ${
                  current === index
                    ? "w-8 bg-crimson"
                    : "w-3 bg-rose-200"
                }`}
            />

          ))}

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="rounded-full border
              border-crimson p-3 text-crimson
              hover:bg-blush"
          >
            <ChevronRight size={22} />
          </button>

        </div>

      </div>
    </section>
  );
}