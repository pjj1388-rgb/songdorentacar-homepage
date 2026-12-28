import Header from "../component/Header";
import Footer from "../component/Footer";
import MobileBar from "../component/MobileBar";
import ReservationBanner from "../component/ReservationBanner";
import BlogCaseSection from "../component/BlogCaseSection";
import ReviewSection from "../component/ReviewSection";

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <BlogCaseSection />
        <ReviewSection />
      </main>
      <Footer />
      <MobileBar />
      <ReservationBanner />
    </>
  );
}
