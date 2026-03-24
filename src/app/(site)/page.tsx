import ExperienceHero from "@/components/home/ExperienceHero";
import EventStorySection from "@/components/home/EventStorySection";
import EventJourneySection from "@/components/home/EventJourneySection";
import EditorialGallerySection from "@/components/home/EditorialGallerySection";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import TestimonialsSection from "@/components/shared/TestimonialsSection";
import CTASection from "@/components/shared/CTASection";

export default function HomePage() {
  return (
    <>
      <ExperienceHero />
      <EventStorySection />
      <EventJourneySection />
      <EditorialGallerySection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
