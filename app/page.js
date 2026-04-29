import { Header } from "@/app/components/header";
import { Hero } from "@/app/components/hero";
import { Mission } from "@/app/components/mission";
import { Missi } from "@/app/components/missi";
import { ImpactStats } from "@/app/components/stats";
import { Partners } from "@/app/components/partner";
import { FullBleedPhoto } from "@/app/components/fullbleed";
import { SplitFeature } from "@/app/components/splitfeature";
import { Footer } from "@/app/components/footer";

export default function Page() {
  return (
    <div className="min-h-dvh bg-[#fbf2ea] text-[#1f1f1f]">
      <Header />
      <main>
        <Hero />
        <Missi />
        <Mission />
        <ImpactStats />
        <Partners />
        <FullBleedPhoto />
        <SplitFeature />  
      </main>
      <Footer />
    </div>
  );
}