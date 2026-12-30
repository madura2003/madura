import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import VideoShowcaseSection from '@/components/VideoShowcaseSection';
import ScheduleSection from '@/components/ScheduleSection';
import LocationsSection from '@/components/LocationsSection';
import PaymentSection from '@/components/PaymentSection';
import StudentWorkSection from '@/components/StudentWorkSection';
import ReviewsSection from '@/components/ReviewsSection';
import SocialMediaSection from '@/components/SocialMediaSection';
import FinalCtaSection from '@/components/FinalCtaSection';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <VideoShowcaseSection />
        <ScheduleSection />
        <LocationsSection />
        <PaymentSection />
        <StudentWorkSection />
        <ReviewsSection />
        <SocialMediaSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
