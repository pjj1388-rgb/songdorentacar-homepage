"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-white pt-40 pb-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-base font-bold text-emerald-600">송도·인천 사고대차 24시간</p>
        <h1 className="mt-4 text-4xl font-extrabold leading-snug tracking-tight text-slate-900 md:text-6xl">
          사고대차, 편한 차로<br />사고수리까지 <span className="text-emerald-600">한 번에</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          렌트카 배차, 차량 수리, 차량 배달까지
          <br />
          추가금액 없이 <span className="font-bold text-emerald-600">무료</span>로 제공합니다.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <a href="tel:01022213110" className="rounded-full bg-emerald-600 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-emerald-600/30 transition hover:bg-emerald-500">
            렌트카 신청하기
          </a>
          <a href="/cases" className="rounded-full border border-slate-300 bg-white px-10 py-4 text-lg font-bold text-slate-900 transition hover:border-emerald-600 hover:text-emerald-600">
            실제 사례 보기
          </a>
        </div>
        <div className="relative mt-14 h-[420px] overflow-hidden rounded-3xl">
          <Image src="/main-garage.webp" alt="송도 야경과 인천대교, 한솔네트웍스 송도사고대차 인천사고대차" fill priority className="object-cover" />
        </div>
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          {[
            ["24시간", "연중무휴 상담"],
            ["100%", "금연 차량"],
            ["365일", "인천 전 지역 배차"],
            ["원스톱", "사고처리 지원"],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="text-4xl font-extrabold text-slate-900">{num}</p>
              <p className="mt-2 text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
