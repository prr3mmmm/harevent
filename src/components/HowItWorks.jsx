import {
  CalendarDays,
  Search,
  GitCompareArrows,
  PartyPopper,
  ArrowRight
} from "lucide-react";

const steps = [
  {
    title: "Choose Your Event",
    text: "Select your event type, preferred location and budget.",
    icon: CalendarDays
  },
  {
    title: "Discover Vendors",
    text: "Explore professionals that match your event requirements.",
    icon: Search
  },
  {
    title: "Compare & Shortlist",
    text: "Compare ratings, prices and save your favourite vendors.",
    icon: GitCompareArrows
  },
  {
    title: "Celebrate Your Event",
    text: "Choose your perfect team and prepare for your celebration.",
    icon: PartyPopper
  }
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5">

        <div className="mb-14 text-center">

          <p className="mb-3 text-sm font-semibold
            tracking-[0.2em] text-crimson">
            SIMPLE. SMART. SEAMLESS.
          </p>

          <h2 className="font-heading text-4xl
            font-bold text-ink md:text-5xl">
            How HarEvent Works
          </h2>

          <div className="mx-auto mt-4 h-1
            w-16 rounded-full bg-gold" />

          <p className="mt-5 text-gray-600">
            Four simple steps towards your perfect event.
          </p>

        </div>

        <div className="grid gap-6
          sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="premium-card relative
                  rounded-3xl border border-rose-100
                  bg-cream p-7 text-center shadow-soft"
              >

                <span className="absolute right-5
                  top-4 font-heading text-4xl
                  font-bold text-crimson/15">
                  0{index + 1}
                </span>

                <div className="mx-auto mb-6 flex
                  h-20 w-20 items-center justify-center
                  rounded-3xl bg-blush text-crimson">

                  <Icon size={34} />

                </div>

                <h3 className="font-heading
                  text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm
                  leading-7 text-gray-600">
                  {step.text}
                </p>

              </div>
            );

          })}

        </div>

        <div className="mt-12 text-center">

          <a
            href="#event-planner"
            className="inline-flex items-center
              gap-3 rounded-full bg-crimson
              px-8 py-4 font-semibold text-white
              hover:bg-maroon"
          >
            Start Planning
            <ArrowRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
}