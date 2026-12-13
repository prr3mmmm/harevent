import { useState } from "react";

import {
  CalendarDays,
  MapPin,
  Users,
  Wallet,
  Star,
  ArrowRight,
  RotateCcw,
  SearchX
} from "lucide-react";

import { vendors } from "../data/vendors";
import { events } from "../data/events";
import { cities } from "../data/cities";

const money = amount =>
  `₹${amount.toLocaleString("en-IN")}`;

export default function EventPlanner({ onDetails }) {

  const [event, setEvent] = useState("All");
  const [city, setCity] = useState("All");
  const [guests, setGuests] = useState(100);
  const [budget, setBudget] = useState(100000);

  // Calculate estimated vendor cost.

  const estimatedCost = vendor =>
    vendor.category === "Catering"
      ? vendor.startingPrice * guests
      : vendor.startingPrice;

  // Recommend vendors based on selected preferences.

  const recommended = vendors
    .filter(vendor =>
      (event === "All" ||
        vendor.eventTypes.includes(event)) &&

      (city === "All" ||
        vendor.city === city) &&

      estimatedCost(vendor) <= budget
    )
    .sort((a, b) => b.rating - a.rating);

  // Reset all preferences.

  const resetPlanner = () => {
    setEvent("All");
    setCity("All");
    setGuests(100);
    setBudget(100000);
  };

  const fieldStyle =
    "mt-3 w-full rounded-xl border border-rose-200 " +
    "bg-white p-3 text-sm outline-none " +
    "focus:border-crimson focus:ring-2 focus:ring-rose-100";

  return (
    <section
      id="event-planner"
      className="bg-maroon py-16 sm:py-24"
    >

      <div className="mx-auto max-w-7xl px-5">

        {/* Section heading */}

        <div className="mb-12 text-center text-white">

          <p className="mb-3 text-sm font-semibold
            tracking-[0.2em] text-[#E8C98C]">
            HAREVENT SMART PLANNER
          </p>

          <h2 className="font-heading text-4xl
            font-bold md:text-5xl">
            Plan Your Perfect Event
          </h2>

          <p className="mx-auto mt-5 max-w-2xl
            text-white/80">
            Tell us about your celebration and discover
            professionals that match your preferences
            and budget.
          </p>

        </div>

        <div className="grid items-start gap-8
          lg:grid-cols-[1fr_1.4fr]">

          {/* Planner controls */}

          <div className="space-y-7 rounded-3xl
            bg-white p-6 shadow-xl sm:p-8">

            <h3 className="font-heading text-2xl
              font-bold text-crimson">
              Your Event Preferences
            </h3>

            {/* Event selection */}

            <label className="block">

              <span className="flex items-center
                gap-2 font-semibold">

                <CalendarDays
                  size={19}
                  className="text-crimson"
                />

                Event Type

              </span>

              <select
                value={event}
                onChange={e =>
                  setEvent(e.target.value)}
                className={fieldStyle}
              >
                <option value="All">
                  All Event Types
                </option>

                {events.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}

              </select>

            </label>

            {/* Location selection */}

            <label className="block">

              <span className="flex items-center
                gap-2 font-semibold">

                <MapPin
                  size={19}
                  className="text-crimson"
                />

                Event Location

              </span>

              <select
                value={city}
                onChange={e =>
                  setCity(e.target.value)}
                className={fieldStyle}
              >

                <option value="All">
                  All Locations
                </option>

                {cities.map(item => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}

              </select>

            </label>

            {/* Guest count */}

            <label className="block">

              <span className="flex items-center
                gap-2 font-semibold">

                <Users
                  size={19}
                  className="text-crimson"
                />

                Number of Guests

              </span>

              <input
                type="number"
                min="1"
                max="10000"
                value={guests}
                onChange={e =>
                  setGuests(
                    Math.min(
                      10000,
                      Math.max(1, Number(e.target.value))
                    )
                  )
                }
                className={fieldStyle}
              />

            </label>

            {/* Interactive budget slider */}

            <div className="rounded-2xl bg-cream p-5">

              <label
                htmlFor="event-budget"
                className="flex items-center gap-2
                  font-semibold"
              >

                <Wallet
                  size={20}
                  className="text-crimson"
                />

                Maximum Vendor Budget

              </label>

              <p className="mt-4 font-heading
                text-3xl font-bold text-crimson">

                {money(budget)}

              </p>

              <input
                id="event-budget"
                type="range"
                min="5000"
                max="500000"
                step="5000"
                value={budget}
                onChange={e =>
                  setBudget(Number(e.target.value))
                }
                className="mt-5 w-full accent-crimson"
              />

              <div className="mt-2 flex justify-between
                text-xs text-gray-500">

                <span>₹5,000</span>
                <span>₹5,00,000</span>

              </div>

              <p className="mt-3 text-xs text-gray-500">
                Budget limit applies to each vendor
                individually.
              </p>

            </div>

            {/* Reset button */}

            <button
              onClick={resetPlanner}
              className="flex w-full items-center
                justify-center gap-2 rounded-xl
                border border-crimson py-3
                font-semibold text-crimson
                hover:bg-blush"
            >

              <RotateCcw size={17} />
              Reset Planner

            </button>

          </div>

          {/* Recommended vendor results */}

          <div className="rounded-3xl
            bg-cream p-6 shadow-xl sm:p-8">

            <div className="mb-6 flex flex-wrap
              items-center justify-between gap-3">

              <h3 className="font-heading
                text-2xl font-bold text-ink">
                Recommended Vendors
              </h3>

              <span className="rounded-full
                bg-blush px-4 py-2 text-sm
                font-semibold text-crimson">

                {recommended.length} Matches

              </span>

            </div>

            <div
              aria-live="polite"
              className="max-h-[650px]
                space-y-4 overflow-y-auto pr-2"
            >

              {recommended.map(vendor => {

                const cost = estimatedCost(vendor);

                const percentage =
                  Math.round(cost / budget * 100);

                return (

                  <article
                    key={vendor.id}
                    className="rounded-2xl border
                      border-rose-100 bg-white
                      p-4 shadow-sm"
                  >

                    <div className="flex gap-4">

                      <img
                        src={vendor.image}
                        alt={`${vendor.category} sample`}
                        loading="lazy"
                        className="h-24 w-24
                          shrink-0 rounded-xl
                          object-cover"
                      />

                      <div className="min-w-0 flex-1">

                        <p className="text-xs
                          font-medium text-crimson">
                          {vendor.category}
                        </p>

                        <h4 className="mt-1
                          font-heading text-lg
                          font-bold">
                          {vendor.name}
                        </h4>

                        <p className="mt-1 flex
                          items-center gap-1
                          text-xs text-gray-500">

                          <MapPin size={13} />

                          {vendor.city}

                        </p>

                        <p className="mt-2 flex
                          items-center gap-1
                          text-sm font-semibold">

                          <Star
                            size={15}
                            fill="#C6A15B"
                            color="#C6A15B"
                          />

                          {vendor.rating} / 5

                        </p>

                      </div>

                    </div>

                    {/* Estimated price */}

                    <div className="mt-4 flex
                      items-center justify-between
                      gap-2 border-t pt-4">

                      <div>

                        <p className="text-xs
                          text-gray-500">

                          {vendor.category === "Catering"
                            ? `${money(vendor.startingPrice)} × ${guests} guests`
                            : "Starting from"}

                        </p>

                        <p className="text-xl
                          font-bold text-crimson">

                          {money(cost)}

                        </p>

                      </div>

                      <button
                        onClick={() =>
                          onDetails(vendor)}
                        className="flex items-center
                          gap-1 rounded-full
                          bg-crimson px-4 py-3
                          text-xs font-semibold
                          text-white hover:bg-maroon"
                      >

                        View Details
                        <ArrowRight size={15} />

                      </button>

                    </div>

                    {/* Budget usage progress bar */}

                    <div className="mt-4">

                      <div className="h-2
                        overflow-hidden rounded-full
                        bg-blush">

                        <div
                          className="h-full rounded-full
                            bg-crimson transition-all"
                          style={{
                            width: `${percentage}%`
                          }}
                        />

                      </div>

                      <p className="mt-2 text-xs
                        text-gray-500">

                        {percentage}% of selected budget

                      </p>

                    </div>

                  </article>

                );

              })}

              {/* No matching vendors */}

              {recommended.length === 0 && (

                <div className="rounded-2xl
                  bg-white px-6 py-12 text-center">

                  <SearchX
                    size={45}
                    className="mx-auto mb-4
                      text-crimson"
                  />

                  <h4 className="font-heading
                    text-xl font-bold">
                    No Matching Vendors
                  </h4>

                  <p className="mt-3 text-sm
                    text-gray-500">
                    Try increasing your budget
                    or changing your preferences.
                  </p>

                  <button
                    onClick={resetPlanner}
                    className="mt-5 rounded-full
                      bg-crimson px-6 py-3
                      text-sm font-semibold
                      text-white"
                  >
                    Reset Preferences
                  </button>

                </div>

              )}

            </div>

            <p className="mt-5 text-xs
              text-gray-500">
              Estimated prices are based on demo vendor
              listings. Final quotations may vary.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}