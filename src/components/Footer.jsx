import {
  MapPin,
  Heart,
  ArrowUpRight,
  ArrowUp
} from "lucide-react";

import Logo from "./Logo";

const groups = [
  {
    title: "Quick Links",
    links: [
      ["Home", "#home"],
      ["About Us", "#about"],
      ["How It Works", "#how-it-works"],
      ["Event Gallery", "#event-gallery"],
      ["Testimonials", "#testimonials"]
    ]
  },
  {
    title: "For Customers",
    links: [
      ["Explore Events", "#event-categories"],
      ["Browse Vendors", "#vendor-results"],
      ["Plan Your Event", "#event-planner"],
      ["Vendor Categories", "#vendor-categories"]
    ]
  }
];

export default function Footer({ onLogin }) {

  return (
    <footer
      id="contact"
      className="bg-[#2B101B] text-white"
    >

      <div className="mx-auto max-w-7xl px-5">

        {/* Footer call to action */}

        <div className="flex flex-col gap-6
          border-b border-white/15 py-12
          md:flex-row md:items-center
          md:justify-between">

          <div>

            <h2 className="font-heading
              text-3xl font-bold text-[#E8C98C]">
              Your Next Celebration Starts Here.
            </h2>

            <p className="mt-3 text-sm text-white/70">
              Discover the right people for your special day.
            </p>

          </div>

          <a
            href="#event-planner"
            className="inline-flex items-center
              justify-center gap-2 rounded-full
              bg-[#E8C98C] px-7 py-4
              font-semibold text-maroon
              hover:bg-white"
          >
            Plan My Event
            <ArrowUpRight size={19} />
          </a>

        </div>

        {/* Main footer content */}

        <div className="grid gap-10 py-14
          sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand */}

          <div className="lg:col-span-2">

            <Logo light />

            <p className="mt-5 max-w-sm text-sm
              leading-7 text-white/70">

              Bringing beautiful celebrations and
              talented event professionals together.
              Plan smarter, discover more and make
              every moment memorable.

            </p>

            <p className="mt-5 flex items-center
              gap-2 text-sm text-white/70">

              <MapPin size={18}
                className="text-[#E8C98C]" />

              Pune, Maharashtra, India

            </p>

          </div>

          {/* Navigation links */}

          {groups.map(group => (

            <div key={group.title}>

              <h3 className="mb-5 font-heading
                text-xl font-bold text-[#E8C98C]">

                {group.title}

              </h3>

              <ul className="space-y-4">

                {group.links.map(([label, href]) => (

                  <li key={label}>

                    <a
                      href={href}
                      className="text-sm text-white/70
                        hover:text-[#E8C98C]"
                    >
                      {label}
                    </a>

                  </li>

                ))}

              </ul>

            </div>

          ))}

          {/* Vendor information */}

          <div>

            <h3 className="mb-5 font-heading
              text-xl font-bold text-[#E8C98C]">
              For Vendors
            </h3>

            <p className="text-sm leading-7
              text-white/70">
              Showcase your services and connect
              with people planning events.
            </p>

            <button
              onClick={() => onLogin("Vendor")}
              className="mt-5 rounded-full border
                border-[#E8C98C] px-5 py-3
                text-sm font-semibold text-[#E8C98C]
                hover:bg-white/10"
            >
              Vendor Login
            </button>

            <button
              onClick={() => onLogin("Customer")}
              className="mt-4 block text-sm
                text-white/70 hover:text-white"
            >
              Customer Login
            </button>

          </div>

        </div>

        {/* Bottom footer */}

        <div className="flex flex-col items-center
          justify-between gap-4 border-t
          border-white/15 py-6 text-center
          text-xs text-white/60 md:flex-row">

          <p>
            © {new Date().getFullYear()} HarEvent.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2">

            Made with

            <Heart
              size={14}
              fill="#E8C98C"
              color="#E8C98C"
            />

            for memorable moments.

          </p>

          <a
            href="#home"
            className="flex items-center gap-2
              rounded-full border border-white/20
              px-4 py-2 hover:text-white"
          >

            Back to Top

            <ArrowUp size={15} />

          </a>

        </div>

      </div>

    </footer>
  );
}