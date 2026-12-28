"use client";

import { useState } from "react";
import { CarFront, KeyRound, ArrowUpRight } from "lucide-react";

const BLOG = "https://blog.naver.com/songdorentacar";

const accidentCases = [
  {
    title: "송도 카니발 주차뺑소니 사고대차",
    desc: "주차 중 물피도주, 동일 차종 카니발로 바로 배차한 실제 사례",
    href: `${BLOG}/224431749456`,
  },
  {
    title: "인천사고대차 티볼리 주차장 사고",
    desc: "주차장 진입로 충돌, 대차부터 수리까지 원스톱으로 진행한 사례",
    href: `${BLOG}/224514958465`,
  },
];

const rentCases = [
  {
    title: "해외입국 단기렌트, 쏘렌토에서 그랜저로 변경",
    desc: "송도 오라카이호텔 반납, 연수구 딜리버리로 진행한 단기렌트 사례",
    href: `${BLOG}/224527018748`,
  },
  {
    title: "송도 단기렌트 쏘나타 디엣지 딜리버리",
    desc: "출퇴근과 아이 픽업을 위해 지하주차장까지 배차한 사례",
    href: `${BLOG}/224504644834`,
  },
  {
    title: "카니발 9인승 친구들과 시골 여행",
    desc: "2박 3일 여행 단기렌트, 자택 딜리버리로 편하게 출발한 사례",
    href: `${BLOG}/224500798756`,
  },
  {
    title: "그랜저 단기렌트 가족 주말여행",
    desc: "송도 8공구 배차, 가족 주말여행으로 이용한 사례",
    href: `${BLOG}/224473648604`,
  },
];

export default function BlogCaseSection() {
  const [tab, setTab] = useState<"accident" | "rent">("accident");
  const cases = tab === "accident" ? accidentCases : rentCases;

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-bold tracking-wide text-emerald-500">
          REAL CASES
        </p>
        <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
          블로그 실제 사례
        </h2>
        <p className="mt-4 text-slate-600">
          사고대차와 단기렌트, 실제 배차 사례를 나눠서 확인하세요.
        </p>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4">
          <button
            onClick={() => setTab("accident")}
            className={`rounded-xl border p-6 text-left transition ${
              tab === "accident"
                ? "border-emerald-500 bg-emerald-500 text-black"
                : "border-slate-200 bg-white text-slate-900 hover:border-emerald-500/60"
            }`}
          >
            <CarFront className="h-8 w-8" />
            <span className="mt-3 block text-2xl font-bold">사고대차</span>
            <span className="mt-1 block text-sm opacity-80">
              보험대차 · 사고수리 원스톱
            </span>
          </button>
          <button
            onClick={() => setTab("rent")}
            className={`rounded-xl border p-6 text-left transition ${
              tab === "rent"
                ? "border-emerald-500 bg-emerald-500 text-black"
                : "border-slate-200 bg-white text-slate-900 hover:border-emerald-500/60"
            }`}
          >
            <KeyRound className="h-8 w-8" />
            <span className="mt-3 block text-2xl font-bold">단기렌트</span>
            <span className="mt-1 block text-sm opacity-80">
              단기렌트 · 월렌트 딜리버리
            </span>
          </button>
        </div>

        {tab === "rent" && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["/rent-case.mp4", "/rent-case2.mp4", "/rent-case3.mp4"].map((src) => (
              <div key={src} className="overflow-hidden rounded-2xl border border-slate-200">
                <video src={src} controls playsInline preload="metadata" className="w-full" />
              </div>
            ))}
          </div>
        )}
        {tab === "accident" && (
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["/accident-case.mp4", "/accident-case2.mp4", "/accident-case3.mp4"].map((src) => (
              <div key={src} className="overflow-hidden rounded-2xl border border-slate-200">
                <video src={src} poster={src === "/accident-case.mp4" ? "/accident-case-poster.jpg" : undefined} controls playsInline preload="metadata" className="w-full" />
              </div>
            ))}
          </div>
        )}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {cases.map((c) => (
            <a
              key={c.href}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-slate-200 bg-white p-7 transition hover:border-emerald-500/60"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-400">
                  {c.title}
                </h3>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-emerald-500" />
              </div>
              <p className="mt-3 leading-7 text-slate-600">{c.desc}</p>
            </a>
          ))}
        </div>

        <p className="mt-10 text-slate-600">
          더 많은 사례는 블로그에서 확인하세요.{" "}
          <a
            href={BLOG}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-emerald-500 underline underline-offset-4 hover:text-emerald-400"
          >
            blog.naver.com/songdorentacar
          </a>
        </p>
      </div>
    </section>
  );
}
