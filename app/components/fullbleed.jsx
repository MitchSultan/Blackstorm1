import Image from "next/image";
import { Container } from "@/components/ui/Container";

export function FullBleedPhoto() {
  return (
    <section className="pb-12 md:pb-16">
      <Container>
        <div className="overflow-hidden rounded-3xl border border-black/5 bg-white/40">
          <div className="relative aspect-[16/10] w-full md:aspect-[21/8]">
            <Image
              src="/fullbleed.jpg"
              alt="Interior photo"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}