import Hero from "@/components/Hero";
import AboutPreview from "@/components/AboutPreview";
import ServicesSection from "@/components/ServicesSection";

export default function Home() {
  return (
    <div className="pt-20">
      <Hero />
      <AboutPreview />
      <ServicesSection />
    </div>
  );
}
