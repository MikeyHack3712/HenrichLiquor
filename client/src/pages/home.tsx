import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import BrandStory from "@/components/brand-story";
import ProductShowcase from "@/components/product-showcase";
import DigitalTastingRoom from "@/components/digital-tasting-room";
import BottleCodeSection from "@/components/bottle-code-section";
import VideoGallery from "@/components/video-gallery";
import NewsletterSignup from "@/components/newsletter-signup";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-luxury-black text-white overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <BrandStory />
      <ProductShowcase />
      <DigitalTastingRoom />
      <BottleCodeSection />
      <VideoGallery />
      <NewsletterSignup />
      <Footer />
    </div>
  );
}
