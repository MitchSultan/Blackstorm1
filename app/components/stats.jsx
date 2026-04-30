import { Container } from "@/components/ui/Container";

const items = [
  {
    label: "PROJECTS DELIVERED",
    value: "20+",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-[#d08a2a]"
        aria-hidden="true"
      >
        <path d="M5 19c2.5-3.5 6-5.5 10.5-6.5" />
        <path d="M14 4l6 6-4 1-1 4-6-6 1-4 4-1Z" />
        <path d="M6.5 16.5c-.8.8-2.3 3.1-2.5 3.5.4-.2 2.7-1.7 3.5-2.5" />
      </svg>
    ),
  },
  {
    label: "YRS OF ENGINEERING EXPERIENCE",
    value: "20+",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-[#d08a2a]"
        aria-hidden="true"
      >
        <path d="M4 20h16" />
        <path d="M6 20V9l6-3 6 3v11" />
        <path d="M10 20v-5h4v5" />
        <path d="M12 3v3" />
        <path d="M11 3h2" />
      </svg>
    ),
  },
  {
    label: "SERVICES DISCIPLINES",
    value: "7",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-[#d08a2a]"
        aria-hidden="true"
      >
        <path d="M8.5 9.5h.01" />
        <path d="M15.5 9.5h.01" />
        <path d="M8 14c1.5 2 6.5 2 8 0" />
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
];

export function ImpactStats() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="rounded-3xl border border-black/5 bg-white/40 px-5 py-10 md:px-10">
          <div className="text-center">
            
            <h2 className="text-2xl md:text-5xl font-semibold text-[#d08a2a] ">
              Our impact in numbers
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-4">
            {items.map((it) => (
              <div
                key={it.label}
                className="flex flex-col items-center rounded-2xl border border-black/5 bg-white/50 p-5 text-center"
              >
                <div className="mb-3 rounded-2xl bg-[#fbf2ea] p-3">
                  {it.icon}
                </div>
                <div className="text-[11px] font-semibold tracking-[0.18em] text-black/50">
                  {it.label}
                </div>
                <div className="mt-3 text-4xl font-medium tracking-tight text-black/80 md:text-5xl">
                  {it.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
