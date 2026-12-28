import Header from "./component/Header";
import Hero from "./component/Hero";
import BlogCaseSection from "./component/BlogCaseSection";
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
        <BlogCaseSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileBar />
      <ReservationBanner />
    </>
  );
}
