import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Network } from "@/components/site/Network";
import { Formats } from "@/components/site/Formats";
import { Comparison } from "@/components/site/Comparison";
import { CaseStudies } from "@/components/site/CaseStudies";
import { Agency } from "@/components/site/Agency";
import { LeadForm } from "@/components/site/LeadForm";

export default function App() {
  return (
    <main>
      <Hero />
      <Stats />
      <Network />
      <Formats />
      <Comparison />
      <CaseStudies />
      <Agency />
      <LeadForm />
    </main>
  );
}
