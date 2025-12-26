import AuroraBackground from '@/components/AuroraBackground';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import ConsultationSection from '@/components/ConsultationSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="relative min-h-screen">
      {/* Aurora background with noise texture */}
      <AuroraBackground />
      
      {/* Main content */}
      <div className="relative z-10">
        <Header />
        
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <ConsultationSection />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Index;
