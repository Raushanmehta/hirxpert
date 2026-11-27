import rawSiteData from "@/data/site.json";
import {
  UserCheck,
  Handshake,
  Users2,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  LucideIcon,
} from "lucide-react";

// ── Root Schema Types ──
export type RawSiteData = typeof rawSiteData;
export type SkillFlowSchema = typeof rawSiteData.SkillFlow;
export type SkillFlowSections = SkillFlowSchema["sections"];
export type SkillFlowTemplateComponents = SkillFlowSchema["templateComponents"];

// ── Universal SectionProps Interface ──
export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

// ── Strongly Typed Section Variant Data Models ──
export type SkillFlowNavbarData = SkillFlowSections["navbar"]["variants"]["SkillFlowNavbar1"];
export type SkillFlowFooterData = SkillFlowSections["footer"]["variants"]["SkillFlowFooter1"];
export type SkillFlowHeroData = SkillFlowSections["hero"]["variants"]["SkillFlowHero1"];
export type SkillFlowAboutData = SkillFlowSections["about"]["variants"]["SkillFlowAbout1"];
export type SkillFlowServiceData = SkillFlowSections["service"]["variants"]["SkillFlowService1"];
export type SkillFlowCtaData = SkillFlowSections["cta"]["variants"]["SkillFlowCta1"];
export type SkillFlowWhyChooseUsData = SkillFlowSections["whyChooseUs"]["variants"]["SkillFlowWhyChooseUs1"];
export type SkillFlowTestimonialData = SkillFlowSections["testimonial"]["variants"]["SkillFlowTestimonial1"];
export type SkillFlowFaqData = SkillFlowSections["faqs"]["variants"]["SkillFlowFaq1"];
export type SkillFlowContactData = SkillFlowSections["contact"]["variants"]["SkillFlowContact1"];

// ── Inferred Sub-item Data Models ──
export type NavItem = SkillFlowNavbarData["navLinks"][0];
export type RawServiceItem = SkillFlowServiceData["servicesList"][0];
export type TestimonialItem = SkillFlowTestimonialData["testimonialsList"][0];
export type CtaPanelItem = SkillFlowCtaData["panels"][0];
export type FaqItem = SkillFlowFaqData["faqList"][0];
export type ContactInfoItem = SkillFlowContactData["info"][0];

// ── Service Item with Hydrated Icon ──
export interface ServiceItem {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
}

export const iconMap: Record<string, LucideIcon> = {
  UserCheck,
  Handshake,
  Users2,
  ShieldCheck,
  Briefcase,
  TrendingUp,
};

// ── Convenience Aliases ──
export type HeroData = SkillFlowHeroData;
export type AboutData = SkillFlowAboutData;
export type ServicesData = SkillFlowServiceData;
export type TestimonialsData = SkillFlowTestimonialData;
export type CtaData = SkillFlowCtaData;
export type WhyChooseUsData = SkillFlowWhyChooseUsData;
export type FaqData = SkillFlowFaqData;
export type ContactData = SkillFlowContactData;
export type FooterData = SkillFlowFooterData;
export type NavbarData = SkillFlowNavbarData;

// ── Default Site Data (Unified Schema Node Map matching print-axis) ──
const sec = rawSiteData.SkillFlow.sections;

export const site = {
  navbar: sec.navbar.variants.SkillFlowNavbar1,
  footer: sec.footer.variants.SkillFlowFooter1,
  hero: sec.hero.variants.SkillFlowHero1,
  about: sec.about.variants.SkillFlowAbout1,
  service: sec.service.variants.SkillFlowService1,
  services: sec.service.variants.SkillFlowService1,
  cta: sec.cta.variants.SkillFlowCta1,
  ctaPanels: sec.cta.variants.SkillFlowCta1.panels,
  whyChooseUs: sec.whyChooseUs.variants.SkillFlowWhyChooseUs1,
  testimonial: sec.testimonial.variants.SkillFlowTestimonial1,
  testimonials: sec.testimonial.variants.SkillFlowTestimonial1,
  faqs: {
    ...sec.faqs.variants.SkillFlowFaq1,
    items: sec.faqs.variants.SkillFlowFaq1.faqList,
    ctaText: sec.faqs.variants.SkillFlowFaq1.cta.label,
    ctaHref: sec.faqs.variants.SkillFlowFaq1.cta.href,
  },
  contact: sec.contact.variants.SkillFlowContact1,

  // Compatibility & Legacy Keys
  navbarData: sec.navbar.variants.SkillFlowNavbar1,
  footerData: sec.footer.variants.SkillFlowFooter1,
  heroData: sec.hero.variants.SkillFlowHero1,
  aboutData: sec.about.variants.SkillFlowAbout1,
  serviceData: sec.service.variants.SkillFlowService1,
  servicesData: sec.service.variants.SkillFlowService1,
  ctaData: sec.cta.variants.SkillFlowCta1,
  whyChooseUsData: sec.whyChooseUs.variants.SkillFlowWhyChooseUs1,
  testimonialData: sec.testimonial.variants.SkillFlowTestimonial1,
  testimonialsData: sec.testimonial.variants.SkillFlowTestimonial1,
  faqsData: sec.faqs.variants.SkillFlowFaq1,
  contactData: sec.contact.variants.SkillFlowContact1,

  // Root References
  SkillFlow: rawSiteData.SkillFlow,
};

// ── Hydrated Data Collections ──
export const servicesData: ServiceItem[] = sec.service.variants.SkillFlowService1.servicesList.map(
  (item: RawServiceItem) => ({
    ...item,
    icon: iconMap[item.iconName] || UserCheck,
  })
);

export const testimonialsData: TestimonialItem[] =
  sec.testimonial.variants.SkillFlowTestimonial1.testimonialsList;

export const siteData = site;
export const siteMap = site;
export type SiteData = typeof site;
export default rawSiteData;
