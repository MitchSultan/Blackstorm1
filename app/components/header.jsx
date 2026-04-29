 "use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useId, useState } from "react";

const nav = ["About", "What we do", "Projects", "Insights", "Contact"];

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#fbf2ea]/85 backdrop-blur">
      <Container>
        <div className="flex min-h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className=" h-42 w-64 p-6 place-items-center  ">
              <img src="/logo.svg" alt="Logo" className="w-full h-full object-contain" />
            </div>
            
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {nav.map((label) => (
              <a
                key={label}
                href="#"
                className="text-sm text-black/70 hover:text-black"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Search
            </Button>
            <Button>Enquire</Button>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/40 text-black/70 backdrop-blur hover:bg-white/60 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          id={menuId}
          className={open ? "pb-4 md:hidden" : "hidden md:hidden"}
        >
          <div className="rounded-2xl border border-black/5 bg-white/50 p-3">
            <nav className="flex flex-col">
              {nav.map((label) => (
                <a
                  key={label}
                  href="#"
                  className="rounded-xl px-3 py-2 text-sm text-black/80 hover:bg-black/5"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
              <div className="mt-2 flex gap-2 px-1 sm:hidden">
                <Button variant="ghost" className="flex-1">
                  Search
                </Button>
                <Button className="flex-1">Enquire</Button>
              </div>
            </nav>
          </div>
        </div>
      </Container>
    </header>
  );
}