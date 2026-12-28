import Header from "./component/Header";
import Hero from "./component/Hero";
import VideoSection from "./component/VideoSection";
import ServiceSection from "./component/ServiceSection";
import BlogCaseSection from "./component/BlogCaseSection";
import StatisticsSection from "./component/StatisticsSection";
import VehicleSection from "./component/VehicleSection";
import AccidentProcess from "./component/AccidentProcess";
import EmergencySection from "./component/EmergencySection";
import CTASection from "./component/CTASection";
import WhyUs from "./component/WhyUs";
import ReviewSection from "./component/ReviewSection";
import ContactSection from "./component/ContactSection";
import Footer from "./component/Footer";
import MobileBar from "./component/MobileBar";
import ReservationBanner from "./component/ReservationBanner";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <VideoSection />

        <StatisticsSection />

        <ServiceSection />

        <BlogCaseSection />

        <VehicleSection />

        <AccidentProcess />

        <EmergencySection />

        <WhyUs />

        <CTASection />

        <ReviewSection />

        <ContactSection />
      </main>

      <Footer />

      <MobileBar />

      <ReservationBanner />
    </>
  );
}