import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Partners() {
  return (
    <section className="pb-12 md:pb-16">
      <Container>
        <div className="rounded-3xl border border-black/5 bg-white/50 p-6 md:p-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-black/50">
            TRUSTED PROJECT PARTNERS
          </p>
          <h3 className="mt-2 text-xl font-semibold text-black/80 md:text-2xl">
            Better value, better outcomes.
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-black/60">
            We collaborate with stakeholders, consultants, and builders to deliver
            high-performing learning environments with long-term value.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {[
              { src: "/qln.png", alt: "QLD Government" },
              { src: "/pe.png", alt: "Partner logo" },
              { src: "/unh.png", alt: "UNHCR" },
              { src: "/med.png", alt: "Partner logo" },
            ].map((p, i) => (
              <span
                key={`${p.src}-${i}`}
                className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs text-black/60"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  className="h-6 md:h-32 w-auto object-contain opacity-80"
                />
              </span>
            ))}
          </div>

          <div className="mt-6">
            <Button>Our partners</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}