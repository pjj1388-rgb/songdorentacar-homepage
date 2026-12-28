import Header from "../component/Header";
import Footer from "../component/Footer";
import MobileBar from "../component/MobileBar";
import ReservationBanner from "../component/ReservationBanner";
import VehicleSection from "../component/VehicleSection";

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <VehicleSection />
      </main>
      <Footer />
      <MobileBar />
      <ReservationBanner />
    </>
  );
}
