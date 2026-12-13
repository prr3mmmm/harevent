import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

const links = [
  { label: "Home", id: "home" },
  { label: "Events", id: "event-categories" },
  { label: "Vendors", id: "vendor-categories" },
  { label: "How It Works", id: "how-it-works" },
  { label: "About Us", id: "about" },
  { label: "Contact", id: "contact" }
];

export default function Navbar({ onLogin }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b
      border-rose-100 bg-white/95 shadow-sm backdrop-blur-xl">

      <nav className="mx-auto flex max-w-7xl
        items-center justify-between gap-5 px-5 py-4">

        <Logo />

        {/* Desktop navigation */}

        <div className="hidden items-center gap-6 xl:flex">
          {links.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm font-medium text-ink
                transition hover:text-crimson"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop buttons */}

        <div className="hidden items-center gap-3 xl:flex">

          <button
            onClick={() => onLogin("Vendor")}
            className="rounded-full border border-crimson
              px-4 py-3 text-sm font-semibold text-crimson
              hover:bg-blush"
          >
            Vendor Login
          </button>

          <button
            onClick={() => onLogin("Customer")}
            className="px-2 text-sm font-semibold
              text-ink hover:text-crimson"
          >
            Login
          </button>

          <a
            href="#event-categories"
            className="flex items-center gap-2 rounded-full
              bg-crimson px-5 py-3 text-sm font-semibold
              text-white hover:bg-maroon"
          >
            Plan My Event
            <ArrowUpRight size={17} />
          </a>

        </div>

        {/* Mobile menu button */}

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-xl border p-3 xl:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>

      </nav>

      {/* Mobile navigation */}

      {open && (
        <div className="space-y-4 border-t
          bg-white p-6 xl:hidden">

          {links.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="block py-2 font-medium
                hover:text-crimson"
            >
              {link.label}
            </a>
          ))}

          <button
            onClick={() => {
              setOpen(false);
              onLogin("Vendor");
            }}
            className="w-full rounded-full border
              border-crimson py-3 text-crimson"
          >
            Vendor Login
          </button>

          <button
            onClick={() => {
              setOpen(false);
              onLogin("Customer");
            }}
            className="w-full rounded-full
              bg-crimson py-3 text-white"
          >
            Customer Login
          </button>

          <a
            href="#event-planner"
            onClick={() => setOpen(false)}
            className="block rounded-full bg-maroon
              py-3 text-center text-white"
          >
            Plan My Event
          </a>

        </div>
      )}
    </header>
  );
}