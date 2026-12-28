"use client";

import {
  Phone,
  MapPin,
  Clock3,
  CarFront,
  ShieldCheck,
  Truck,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <p className="font-semibold tracking-wide text-emerald-500">
            CONTACT
          </p>

          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            한솔네트웍스
            <span className="text-emerald-500"> 24시 상담</span>
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            송도사고대차 · 인천사고대차 · 보험대차 · 단기렌트 전문
          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Left */}

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-10">

            <div className="space-y-8">

              <div className="flex gap-5">

                <Phone className="text-emerald-500" size={28} />

                <div>

                  <p className="text-sm text-slate-600">
                    사고대차 상담 및 배차 문의
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-slate-900">
                    010-2221-3110
                  </h3>

                </div>

              </div>

              <div className="flex gap-5">

                <MapPin className="text-emerald-500" size={28} />

                <div>

                  <p className="text-sm text-slate-600">
                    서비스 가능 지역
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    인천 연수구 송도동 112 상가 102호
                    </h3>

                    <p className="mt-1 text-sm text-slate-600">송도·인천 전 지역 출장 배차</p>

                </div>

              </div>

              <div className="flex gap-5">

                <Clock3 className="text-emerald-500" size={28} />

                <div>

                  <p className="text-sm text-slate-600">
                    운영시간
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    365일 24시간 사고대차 상담
                  </h3>

                </div>

              </div>

            </div>

            <div className="mt-12 flex flex-wrap gap-4">

              <a
                href="tel:01022213110"
                className="rounded-full bg-emerald-600 px-8 py-4 font-bold text-white transition"
              >
                사고대차 전화상담
              </a>

              <a
                href="https://blog.naver.com/songdorentacar"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-emerald-500 px-8 py-4 font-bold text-emerald-500 transition hover:bg-emerald-500 hover:text-black"
              >
                사고대차 실제 사례
              </a>

            </div>

          </div>

          {/* Right */}

          <div className="grid gap-5">

            <div className="rounded-2xl bg-slate-50 p-7">
              <CarFront className="text-emerald-500" />
              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                송도·인천 사고대차 전문
              </h3>
              <p className="mt-3 text-slate-600">
                사고현장 출동부터 보험대차, 렌터카 배차,
                사고수리 지원까지 원스톱으로 진행합니다.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-7">
              <Truck className="text-emerald-500" />
              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                인천 전 지역 무료 딜리버리
              </h3>
              <p className="mt-3 text-slate-600">
                고객님이 계신 곳까지 렌터카를 배차하고
                수리 완료 후 차량 회수를 지원합니다.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-7">
              <ShieldCheck className="text-emerald-500" />
              <h3 className="mt-4 text-2xl font-bold text-slate-900">
                100% 금연차량
              </h3>
              <p className="mt-3 text-slate-600">
                국산차부터 프리미엄 수입차까지
                신차급 컨디션으로 깨끗하게 관리합니다.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
