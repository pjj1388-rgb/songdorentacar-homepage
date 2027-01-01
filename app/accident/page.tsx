import Header from "../component/Header";
import Footer from "../component/Footer";
import MobileBar from "../component/MobileBar";
import ReservationBanner from "../component/ReservationBanner";
import Link from "next/link";
import { CarFront, Phone } from "lucide-react";
import AccidentProcess from "../component/AccidentProcess";
import BlogCaseSection from "../component/BlogCaseSection";

export default function Page() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="bg-white px-4 pt-10">
          <div className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row">
            <Link
              href="/dispatch"
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-orange-500 py-4 text-lg font-bold text-white shadow-lg shadow-orange-500/30 transition hover:bg-orange-400"
            >
              <CarFront className="h-5 w-5" />
              사고대차 즉시 신청
            </Link>
            <a
              href="tel:01022213110"
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-emerald-600/30 py-4 text-lg font-bold text-emerald-600 transition hover:bg-emerald-50"
            >
              <Phone className="h-5 w-5" />
              전화 신청
            </a>
          </div>
        </section>
        <AccidentProcess />
        <BlogCaseSection />
      </main>
      <Footer />
      <MobileBar />
      <ReservationBanner />
    </>
  );
}
