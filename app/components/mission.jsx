import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Mission() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="text-2xl font-semibold text-black/80 md:text-3xl">
            We go above and beyond because the infrastructure we build actually matters
            </h2>

            <p className="mt-4 text-sm leading-6 text-black/60">
            With RPEQ certification across civil, structural, and marine disciplines, Blackstorm Engineers brings technical authority and real field experience to every engagement
            </p>

            <ul className="mt-6 space-y-2 text-sm text-black/70">
              {[
                "RPEQ Certified",
                "QUU Endorsed",
                "Engineers Australia",
                "Safety, accessibility, and wellbeing",
              ].map((x) => (
                <li key={x} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#d08a2a]" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <Button>About</Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-black/5 bg-white/50">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/mission-1.jpg"
                  alt="Mission image 1"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold tracking-[0.18em] text-black/50">
                  PROJECTS
                </p>
                <p className="mt-1 text-sm font-medium text-black/75">
                  View our education spaces
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-black/5 bg-white/50">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/mission-2.jpg"
                  alt="Mission image 2"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="text-xs font-semibold tracking-[0.18em] text-black/50">
                  INSIGHTS
                </p>
                <p className="mt-1 text-sm font-medium text-black/75">
                  Articles & updates
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}