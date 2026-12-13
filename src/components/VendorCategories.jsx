import { ArrowRight, ArrowUpRight } from "lucide-react";
import { vendorCategories } from "../data/categories";
import { vendors } from "../data/vendors";

export default function VendorCategories({ onSelect }) {
  return (
    <section
      id="vendor-categories"
      className="bg-white py-16 sm:py-24"
    >

      <div className="mx-auto max-w-7xl px-5">

        {/* Section heading */}

        <div className="mb-12 text-center">

          <p className="mb-3 text-sm font-semibold
            tracking-[0.2em] text-crimson">
            FIND YOUR PERFECT TEAM
          </p>

          <h2 className="font-heading text-4xl
            font-bold text-ink md:text-5xl">
            Popular Vendor Categories
          </h2>

          <div className="mx-auto mt-4 h-1
            w-16 rounded-full bg-gold" />

          <p className="mx-auto mt-5 max-w-2xl
            text-gray-600">
            Discover talented professionals who bring
            your dream celebration to life.
          </p>

        </div>

        {/* Vendor category cards */}

        <div className="grid grid-cols-2 gap-4
          md:grid-cols-3 lg:grid-cols-4 lg:gap-6">

          {vendorCategories.map(
            ({ name, icon: Icon, image }) => {

              const count = name === "More"
                ? vendors.length
                : vendors.filter(
                    vendor => vendor.category === name
                  ).length;

              return (
                <button
                  key={name}
                  onClick={() =>
                    onSelect(
                      name === "More" ? "All" : name
                    )
                  }
                  className="premium-card group
                    overflow-hidden rounded-3xl
                    border border-rose-100 bg-white
                    text-left shadow-soft"
                >

                  {/* Category image */}

                  <div className="relative h-40
                    overflow-hidden bg-blush sm:h-56">

                    <img
                      src={image}
                      alt={`${name} event service`}
                      loading="lazy"
                      onError={e => {
                        e.currentTarget.style.display =
                          "none";
                      }}
                      className="h-full w-full
                        object-cover transition
                        duration-700
                        group-hover:scale-110"
                    />

                    <div className="absolute inset-0
                      bg-gradient-to-t from-black/25
                      to-transparent" />

                    <span className="absolute right-3
                      top-3 rounded-full bg-white/90
                      p-2 text-crimson shadow-sm">

                      <ArrowUpRight size={18} />

                    </span>

                  </div>

                  {/* Category information */}

                  <div className="p-4 sm:p-5">

                    <div className="mb-3 flex h-11
                      w-11 items-center justify-center
                      rounded-2xl bg-blush
                      text-crimson transition
                      group-hover:bg-crimson
                      group-hover:text-white">

                      <Icon size={23} />

                    </div>

                    <h3 className="font-heading
                      text-lg font-bold text-ink
                      sm:text-xl">
                      {name}
                    </h3>

                    <p className="mt-2 text-xs
                      text-gray-500 sm:text-sm">

                      {count} {count === 1
                        ? "vendor"
                        : "vendors"} available

                    </p>

                    <div className="mt-4 flex
                      items-center gap-2 text-sm
                      font-semibold text-crimson">

                      Explore
                      <ArrowRight size={16} />

                    </div>

                  </div>

                </button>
              );
            }
          )}

        </div>

        {/* View all vendors */}

        <div className="mt-10 text-center">

          <button
            onClick={() => onSelect("All")}
            className="inline-flex items-center gap-3
              rounded-full bg-crimson px-8 py-4
              font-semibold text-white
              hover:bg-maroon"
          >
            View All Vendors
            <ArrowRight size={19} />
          </button>

        </div>

      </div>

    </section>
  );
}