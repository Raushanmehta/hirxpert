import AboutSection from "@/section/AboutSection";
import ContactSection from "@/section/ContactSection";
import CtaSection from "@/section/CtaSection";
import FAQsSection from "@/section/FAQsSection";
import HeroSection from "@/section/HeroSection";
import ServiceSection from "@/section/ServiceSecton";
import TestimonialSection from "@/section/TestimonialSection";
import WhyChooseUsSection from "@/section/WhyChooseUsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <WhyChooseUsSection />
      <TestimonialSection />
      <CtaSection />
      <FAQsSection />
      <ContactSection />
    </main>
  );
}
