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

// Schema types
export type RawSiteData = typeof rawSiteData;
export type HirxpertSchema = typeof rawSiteData.Hirxpert;
export type HirxpertSections = HirxpertSchema["sections"];
export type HirxpertTemplateComponents = HirxpertSchema["templateComponents"];

// Backward compatibility types
export type SkillFlowSchema = HirxpertSchema;
export type SkillFlowSections = HirxpertSections;
export type SkillFlowTemplateComponents = HirxpertTemplateComponents;

// Section props
export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

// Section models
export type HirxpertNavbarData = HirxpertSections["navbar"]["variants"]["HirxpertNavbar1"];
export type HirxpertFooterData = HirxpertSections["footer"]["variants"]["HirxpertFooter1"];
export type HirxpertHeroData = HirxpertSections["hero"]["variants"]["HirxpertHero1"];
export type HirxpertAboutData = HirxpertSections["about"]["variants"]["HirxpertAbout1"];
export type HirxpertServiceData = HirxpertSections["service"]["variants"]["HirxpertService1"];
export type HirxpertCtaData = HirxpertSections["cta"]["variants"]["HirxpertCta1"];
export type HirxpertWhyChooseUsData = HirxpertSections["whyChooseUs"]["variants"]["HirxpertWhyChooseUs1"];
export type HirxpertTestimonialData = HirxpertSections["testimonial"]["variants"]["HirxpertTestimonial1"];
export type HirxpertFaqData = HirxpertSections["faqs"]["variants"]["HirxpertFaq1"];
export type HirxpertContactData = HirxpertSections["contact"]["variants"]["HirxpertContact1"];

// Backward compatibility aliases for section models
export type SkillFlowNavbarData = HirxpertNavbarData;
export type SkillFlowFooterData = HirxpertFooterData;
export type SkillFlowHeroData = HirxpertHeroData;
export type SkillFlowAboutData = HirxpertAboutData;
export type SkillFlowServiceData = HirxpertServiceData;
export type SkillFlowCtaData = HirxpertCtaData;
export type SkillFlowWhyChooseUsData = HirxpertWhyChooseUsData;
export type SkillFlowTestimonialData = HirxpertTestimonialData;
export type SkillFlowFaqData = HirxpertFaqData;
export type SkillFlowContactData = HirxpertContactData;

// Sub models
export type NavItem = HirxpertNavbarData["navLinks"][0];
export type RawServiceItem = HirxpertServiceData["servicesList"][0];
export type TestimonialItem = HirxpertTestimonialData["testimonialsList"][0];
export type CtaPanelItem = HirxpertCtaData["panels"][0];
export type FaqItem = HirxpertFaqData["faqList"][0];
export type ContactInfoItem = HirxpertContactData["info"][0];

// Hydrated items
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

// Aliases
export type HeroData = HirxpertHeroData;
export type AboutData = HirxpertAboutData;
export type ServicesData = HirxpertServiceData;
export type TestimonialsData = HirxpertTestimonialData;
export type CtaData = HirxpertCtaData;
export type WhyChooseUsData = HirxpertWhyChooseUsData;
export type FaqData = HirxpertFaqData;
export type ContactData = HirxpertContactData;
export type FooterData = HirxpertFooterData;
export type NavbarData = HirxpertNavbarData;

// Site data
const sec = rawSiteData.Hirxpert.sections;

export const site = {
  navbar: sec.navbar.variants.HirxpertNavbar1,
  footer: sec.footer.variants.HirxpertFooter1,
  hero: sec.hero.variants.HirxpertHero1,
  about: sec.about.variants.HirxpertAbout1,
  service: sec.service.variants.HirxpertService1,
  services: sec.service.variants.HirxpertService1,
  cta: sec.cta.variants.HirxpertCta1,
  ctaPanels: sec.cta.variants.HirxpertCta1.panels,
  whyChooseUs: sec.whyChooseUs.variants.HirxpertWhyChooseUs1,
  testimonial: sec.testimonial.variants.HirxpertTestimonial1,
  testimonials: sec.testimonial.variants.HirxpertTestimonial1,
  faqs: {
    ...sec.faqs.variants.HirxpertFaq1,
    items: sec.faqs.variants.HirxpertFaq1.faqList,
    ctaText: sec.faqs.variants.HirxpertFaq1.cta.label,
    ctaHref: sec.faqs.variants.HirxpertFaq1.cta.href,
  },
  contact: sec.contact.variants.HirxpertContact1,

  // Legacy keys
  navbarData: sec.navbar.variants.HirxpertNavbar1,
  footerData: sec.footer.variants.HirxpertFooter1,
  heroData: sec.hero.variants.HirxpertHero1,
  aboutData: sec.about.variants.HirxpertAbout1,
  serviceData: sec.service.variants.HirxpertService1,
  servicesData: sec.service.variants.HirxpertService1,
  ctaData: sec.cta.variants.HirxpertCta1,
  whyChooseUsData: sec.whyChooseUs.variants.HirxpertWhyChooseUs1,
  testimonialData: sec.testimonial.variants.HirxpertTestimonial1,
  testimonialsData: sec.testimonial.variants.HirxpertTestimonial1,
  faqsData: sec.faqs.variants.HirxpertFaq1,
  contactData: sec.contact.variants.HirxpertContact1,

  // Root references
  Hirxpert: rawSiteData.Hirxpert,
  SkillFlow: rawSiteData.Hirxpert,
};

// Hydrated collections
export const servicesData: ServiceItem[] = sec.service.variants.HirxpertService1.servicesList.map(
  (item: RawServiceItem) => ({
    ...item,
    icon: iconMap[item.iconName] || UserCheck,
  })
);

export const testimonialsData: TestimonialItem[] =
  sec.testimonial.variants.HirxpertTestimonial1.testimonialsList;

export const siteData = site;
export const siteMap = site;
export type SiteData = typeof site;
export default rawSiteData;
