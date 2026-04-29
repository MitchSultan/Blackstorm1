import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function SplitFeature() {
  return (
    <section className="pb-14 md:pb-20">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-3xl border border-black/5 bg-white/40">
            <div className="relative aspect-[4/3]">
              <Image
                src="/split.jpg"
                alt="People collaborating"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-black/50">
              HOW WE WORK
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-black/80 md:text-3xl">
              Let’s join forces to create lasting, positive change.
            </h3>
            <p className="mt-4 text-sm leading-6 text-black/60">
              We go above & beyond to deliver exceptional educational facilities
              because we care—about students, communities, and the future.
            </p>
            <div className="mt-6 flex gap-2">
              <Button>Get in touch</Button>
              <Button variant="ghost">Our approach</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}