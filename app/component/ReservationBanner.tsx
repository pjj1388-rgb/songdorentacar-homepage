import Link from "next/link";
import { CarFront } from "lucide-react";

export default function ReservationBanner() {
  return (
    <Link
      href="/dispatch"
      className="fixed right-4 bottom-28 z-50 flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-bold text-white shadow-orange-500/40 shadow-2xl transition hover:bg-orange-400 md:bottom-6"
    >
      <CarFront className="h-5 w-5" />
      사고대차 즉시 신청
    </Link>
  );
}
