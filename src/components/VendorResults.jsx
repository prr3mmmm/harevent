import { useState, useEffect } from "react";

import {
  Heart,
  SlidersHorizontal,
  SearchX
} from "lucide-react";

import VendorCard from "./VendorCard.jsx";

export default function VendorResults({
  vendors,
  filters,
  setFilters,
  onDetails
}) {

  // Load previously saved favourites.

  const [favourites, setFavourites] = useState(() => {

    try {
      const saved = JSON.parse(
        localStorage.getItem("harevent-favourites")
        || "[]"
      );

      return Array.isArray(saved) ? saved : [];

    } catch {
      return [];
    }

  });

  const [showFavourites, setShowFavourites] =
    useState(false);

  // Save favourites whenever they change.

  useEffect(() => {

    try {
      localStorage.setItem(
        "harevent-favourites",
        JSON.stringify(favourites)
      );
    } catch {
      // Continue working if storage is unavailable.
    }

  }, [favourites]);

  // Add or remove a favourite vendor.

  const toggleFavourite = id => {

    setFavourites(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );

  };

  // Preserve existing homepage filters.

  const chips = [
    ["event", filters.event],
    ["category", filters.category],
    ["city", filters.city]
  ].filter(([, value]) =>
    value && value !== "All"
  );

  const clearFilters = () => {

    setFilters({
      event: "All",
      category: "All",
      city: "All"
    });

    setShowFavourites(false);

  };

  // Display selected favourites if enabled.

  const visibleVendors = showFavourites
    ? vendors.filter(vendor =>
        favourites.includes(vendor.id)
      )
    : vendors;

  return (
    <section
      id="vendor-results"
      className="bg-cream py-16 sm:py-24"
    >

      <div className="mx-auto max-w-7xl px-5">

        {/* Section heading */}

        <div className="mb-12 text-center">

          <p className="mb-3 text-sm font-semibold
            tracking-[0.2em] text-crimson">
            DISCOVER YOUR DREAM TEAM
          </p>

          <h2 className="font-heading text-4xl
            font-bold text-ink md:text-5xl">
            Featured Vendors
          </h2>

          <div className="mx-auto mt-4 h-1
            w-16 rounded-full bg-gold" />

          <p className="mx-auto mt-5 max-w-2xl
            text-gray-600">

            Discover event professionals and find
            the perfect team for your celebration.

          </p>

        </div>

        {/* Vendor controls */}

        <div className="mb-8 flex flex-wrap
          items-center justify-between gap-4">

          <p className="text-sm text-gray-600">

            Showing

            <strong className="mx-1 text-crimson">
              {visibleVendors.length}
            </strong>

            vendors

          </p>

          <button
            type="button"
            aria-pressed={showFavourites}
            onClick={() =>
              setShowFavourites(!showFavourites)
            }
            className={`flex items-center gap-2
              rounded-full border border-crimson
              px-5 py-3 text-sm font-semibold ${
                showFavourites
                  ? "bg-crimson text-white"
                  : "bg-white text-crimson"
              }`}
          >

            <Heart
              size={18}
              fill={showFavourites
                ? "currentColor"
                : "none"}
            />

            My Favourites ({favourites.length})

          </button>

        </div>

        {/* Active filters */}

        <div className="mb-8 flex flex-wrap
          items-center gap-3">

          <SlidersHorizontal
            size={18}
            className="text-crimson"
          />

          {chips.length === 0 && (
            <span className="text-sm text-gray-500">
              All categories and locations
            </span>
          )}

          {chips.map(([key, value]) => (

            <button
              key={key}
              onClick={() =>
                setFilters(previous => ({
                  ...previous,
                  [key]: "All"
                }))
              }
              className="rounded-full bg-white
                px-4 py-2 text-xs font-medium
                text-crimson shadow-sm"
            >

              {value} ×

            </button>

          ))}

          {(chips.length > 0 || showFavourites) && (

            <button
              onClick={clearFilters}
              className="text-sm font-semibold
                text-crimson underline"
            >
              Clear filters
            </button>

          )}

        </div>

        {/* Vendor card grid */}

        {visibleVendors.length > 0 ? (

          <div className="grid gap-6
            sm:grid-cols-2 lg:grid-cols-3
            xl:grid-cols-4">

            {visibleVendors.map(vendor => (

              <VendorCard
                key={vendor.id}
                vendor={vendor}
                favourite={favourites.includes(vendor.id)}
                onToggleFavourite={toggleFavourite}
                onDetails={onDetails}
              />

            ))}

          </div>

        ) : (

          /* Empty results message */

          <div className="rounded-3xl bg-white
            px-6 py-16 text-center shadow-soft">

            <SearchX
              size={50}
              className="mx-auto mb-5 text-crimson"
            />

            <h3 className="font-heading
              text-2xl font-bold">

              {showFavourites
                ? "No matching favourites"
                : "No vendors found"}

            </h3>

            <p className="mt-3 text-sm text-gray-500">

              {showFavourites
                ? "Save vendors using the heart button or clear your filters."
                : "Try another city or event category."}

            </p>

            <button
              onClick={clearFilters}
              className="mt-6 rounded-full
                bg-crimson px-7 py-3
                font-semibold text-white"
            >
              Explore All Vendors
            </button>

          </div>

        )}

      </div>

    </section>
  );
}