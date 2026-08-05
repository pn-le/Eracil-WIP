import { Comparison } from "@/components/features/comparison";
import { Features } from "@/components/features/features";
import { FinalCta } from "@/components/features/final-cta";
import { Hero } from "@/components/features/hero";
import { Problem } from "@/components/features/problem";
import { Proof } from "@/components/features/proof";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <Proof />
      <Features />
      <Comparison />
      <FinalCta />
    </main>
  );
}
