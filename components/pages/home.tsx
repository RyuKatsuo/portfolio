import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/components/sections/home/hero-section";
import { TechStackSection } from "@/components/sections/home/tech-stack-section";
import { portfolio } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background">
      <Navbar activePage="home" cvUrl={portfolio.cvUrl} />
      <HeroSection githubUrl={portfolio.links.github} linkedinUrl={portfolio.links.linkedin} email={portfolio.links.email} />
      <TechStackSection />
    </main>
  );
}
