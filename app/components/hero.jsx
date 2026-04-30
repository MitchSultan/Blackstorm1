import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="pt-8 md:pt-10">
      <Container>
        <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-black/50">
            RPEQ Certified · QUU Endorsed · Engineers Australia
            </p>
            <h1 className="mt-2 text-3xl font-semibold leading-tight text-[#d08a2a] md:text-5xl">
            Engineering solutions built for the real world
            </h1>
          </div>

         
        </div>

        <div className="mt-24 w-full rounded-3xl border border-black/5 bg-white/40">
          <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
            <Image
              src="https://cdn.cosmos.so/3a1aa89c-bbcc-410d-9eea-6421d5934e2a?format=jpeg"
              alt="Hero image"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}