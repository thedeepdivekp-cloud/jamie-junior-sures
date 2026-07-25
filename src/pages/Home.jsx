import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import FreeBet from "../components/home/FreeBet";
import WhatsAppSupport from "../components/home/WhatsAppSupport";
import WhyChooseUs from "../components/home/WhyChooseUs";
import VIPPackages from "../components/home/VIPPackages";
import ResultsPreview from "../components/home/ResultsPreview";
import Testimonials from "../components/home/Testimonials";
import CTA from "../components/home/CTA";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FreeBet />
      <WhatsAppSupport />
      <WhyChooseUs />
      <VIPPackages />
      <ResultsPreview />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;