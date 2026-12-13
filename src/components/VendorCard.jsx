import { useState } from "react";

import {
  Heart,
  Star,
  MapPin,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from "lucide-react";

import { eventCategories } from "../data/categories";

export default function VendorCard({
  vendor,
  favourite,
  onToggleFavourite,
  onDetails
}) {

  const [current, setCurrent] = useState(0);

  const hasPortfolio = Boolean(vendor.images?.length);

  // Use event inspiration images until
  // actual vendor portfolio images are available.

  const images = hasPortfolio
    ? vendor.images
    : [...new Set([
        vendor.image,
        ...eventCategories
          .filter(event =>
            vendor.eventTypes.includes(event.name)
          )
          .map(event => event.image)
      ].filter(Boolean))].slice(0, 3);

  const nextImage = () => {
    setCurrent(prev =>
      (prev + 1) % images.length
    );
  };

  const previousImage = () => {
    setCurrent(prev =>
      (prev - 1 + images.length) % images.length
    );
  };

  return (
    <article className="premium-card group
      flex h-full flex-col overflow-hidden
      rounded-3xl border border-rose-100
      bg-white shadow-soft">

      {/* Vendor image carousel */}

      <div className="relative aspect-[4/3]
        overflow-hidden bg-blush">

        <img
          key={images[current]}
          src={images[current]}
          alt={hasPortfolio
            ? vendor.name
            : `${vendor.category} inspiration`}
          loading="lazy"
          onError={e => {
            e.currentTarget.style.visibility = "hidden";
          }}
          className="h-full w-full object-cover
            transition duration-500
            group-hover:scale-105"
        />

        {/* Vendor category */}

        <span className="absolute left-3 top-3
          rounded-full bg-white/95 px-3 py-2
          text-xs font-semibold text-crimson shadow">

          {vendor.category}

        </span>

        {/* Animated favourite button */}

        <button
          type="button"
          aria-label={favourite
            ? "Remove from favourites"
            : "Add to favourites"}
          aria-pressed={favourite}
          onClick={() =>
            onToggleFavourite(vendor.id)
          }
          className="absolute right-3 top-3
            rounded-full bg-white p-3 shadow-lg
            transition hover:scale-110
            active:scale-90"
        >

          <Heart
            size={22}
            fill={favourite ? "#E11D48" : "none"}
            color={favourite ? "#E11D48" : "#555555"}
            className={favourite
              ? "animate-heart-pop"
              : ""}
          />

        </button>

        {/* Carousel arrows */}

        {images.length > 1 && (
          <>

            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous image"
              className="absolute left-3 top-1/2
                -translate-y-1/2 rounded-full
                bg-white/90 p-2 text-ink shadow
                hover:bg-white"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-3 top-1/2
                -translate-y-1/2 rounded-full
                bg-white/90 p-2 text-ink shadow
                hover:bg-white"
            >
              <ChevronRight size={20} />
            </button>

            {/* Image indicators */}

            <div className="absolute bottom-4
              left-1/2 flex -translate-x-1/2
              items-center gap-2">

              {images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={current === index}
                  className="flex h-6 items-center
                    justify-center"
                >
                  <span className={`h-2 rounded-full
                    transition-all ${
                      current === index
                        ? "w-6 bg-white"
                        : "w-2 bg-white/60"
                    }`}
                  />
                </button>
              ))}

            </div>

          </>
        )}

        {!hasPortfolio && (
          <span className="absolute bottom-1 right-2
            rounded bg-black/60 px-2 py-1
            text-[9px] text-white">
            Sample imagery
          </span>
        )}

      </div>

      {/* Vendor information */}

      <div className="flex flex-1 flex-col p-5">

        <div className="flex items-start
          justify-between gap-2">

          <h3 className="font-heading text-xl
            font-bold text-ink">

            {vendor.name}

          </h3>

          <span className="flex shrink-0
            items-center gap-1 rounded-lg
            bg-green-700 px-2 py-1
            text-xs font-semibold text-white">

            {vendor.rating}

            <Star size={12} fill="white" />

          </span>

        </div>

        {/* Verified vendor badge */}

        {vendor.verified === true && (
          <p className="mt-2 flex items-center
            gap-1 text-xs font-semibold
            text-green-700">

            <BadgeCheck size={16} />
            Verified Vendor

          </p>
        )}

        {/* Customer reviews */}

        <p className="mt-2 text-xs text-gray-500">
          {vendor.reviewCount != null
            ? `${vendor.reviewCount} customer reviews`
            : "Review count unavailable"}
        </p>

        {vendor.reviews?.length > 0 && (
          <p className="mt-2 rounded-xl
            bg-cream p-3 text-xs italic
            text-gray-600">
            "{vendor.reviews[0].comment}"
          </p>
        )}

        {/* Vendor location */}

        <p className="mt-3 flex items-center
          gap-2 text-sm text-gray-500">

          <MapPin size={16} className="text-crimson" />

          {vendor.city}

        </p>

        {/* Supported event types */}

        <div className="mt-4 mb-5 flex
          flex-wrap gap-2">

          {vendor.eventTypes.map(event => (
            <span
              key={event}
              className="rounded-full bg-blush
                px-3 py-1 text-xs text-crimson"
            >
              {event}
            </span>
          ))}

        </div>

        {/* Starting price */}

        <div className="mt-auto border-t
          border-rose-100 pt-4">

          <p className="text-xs text-gray-500">
            Starting from
          </p>

          <p className="mt-1 text-2xl
            font-bold text-crimson">

            ₹{vendor.startingPrice.toLocaleString("en-IN")}

            {vendor.category === "Catering" && (
              <span className="text-xs font-normal">
                {" / plate"}
              </span>
            )}

          </p>

        </div>

        {/* View details button */}

        <button
          type="button"
          onClick={() => onDetails(vendor)}
          className="mt-5 flex w-full items-center
            justify-center gap-2 rounded-xl
            bg-crimson py-3 text-sm font-semibold
            text-white hover:bg-maroon"
        >

          View Details

          <ArrowRight size={17} />

        </button>

      </div>

    </article>
  );
}