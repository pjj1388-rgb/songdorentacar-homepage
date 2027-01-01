import type { Metadata } from "next";
import Header from "../component/Header";
import Footer from "../component/Footer";
import MobileBar from "../component/MobileBar";
import DispatchForm from "../component/DispatchForm";

export const metadata: Metadata = {
  title: "사고대차 즉시 신청 | 한솔네트웍스 송도지점",
  description:
    "인천사고대차·송도사고대차 즉시 신청. 보험 접수번호와 위치만 남기면 가까운 차량이 바로 출발합니다. 인천 전 지역 24시간, 한솔네트웍스 송도지점 010-2221-3110",
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="bg-white px-4 pt-28 pb-32 md:pt-32">
        <DispatchForm />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
