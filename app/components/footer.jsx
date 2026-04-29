import { Container } from "@/components/ui/Container";

const cols = [
  { title: "Company", links: ["About", "Team", "Careers"] },
  { title: "Work", links: ["Projects", "Capabilities", "Insights"] },
  { title: "Contact", links: ["Enquire", "Locations", "LinkedIn"] },
];

export function FooterPanel() {
  return (
    <footer className="bg-[#c66f12] text-white">
      <Container>
        <div className="py-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-start">
            <div>
              <h3 className="text-2xl font-semibold leading-tight md:text-3xl">
              Solve complex problems.
                <br />
                 Build smart solutions.
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-white/85">
               
Reach out to our team for a no-obligation consultation on your next project no matter the scale or discipline
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-3">
              {cols.map((c) => (
                <div key={c.title}>
                  <div className="text-xs font-semibold tracking-[0.18em] text-white/85">
                    {c.title.toUpperCase()}
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-white/90">
                    {c.links.map((l) => (
                      <li key={l}>
                        <a href="#" className="hover:text-white">
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 border-t border-white/20 pt-6 text-xs text-white/80">
            © {new Date().getFullYear()} ©  Blackstorm Engineers Pty Ltd. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
}

export function Footer() {
  return <FooterPanel />;
}