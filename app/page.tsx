import Header from "./component/Header";
import Hero from "./component/Hero";
import ServiceSection from "./component/ServiceSection";
import BlogCaseSection from "./component/BlogCaseSection";
import VehicleSection from "./component/VehicleSection";
import AccidentProcess from "./component/AccidentProcess";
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

        <ServiceSection />

        <BlogCaseSection />

        <VehicleSection />

        <AccidentProcess />

        <ReviewSection />

        <ContactSection />
      </main>

      <Footer />

      <MobileBar />

      <ReservationBanner />
    </>
  );
}
