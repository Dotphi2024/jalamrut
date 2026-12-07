import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductVariantsSection from "@/components/ProductVariantsSection";
import VideoGallerySection from "@/components/VideoGallerySection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <div className="flex flex-col min-h-screen">
          <HeroSection />
          <AboutSection />
          <ProductVariantsSection />
          <VideoGallerySection />
          <FaqSection />
          <ContactSection />
        </div>
      </main>
      <Footer />
    </>
  );
}
