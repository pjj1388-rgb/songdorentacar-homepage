import Header from "../component/Header";
import Footer from "../component/Footer";
import MobileBar from "../component/MobileBar";
import ReservationBanner from "../component/ReservationBanner";
import AccidentProcess from "../component/AccidentProcess";
import BlogCaseSection from "../component/BlogCaseSection";

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <AccidentProcess />
        <BlogCaseSection />
      </main>
      <Footer />
      <MobileBar />
      <ReservationBanner />
    </>
  );
}
