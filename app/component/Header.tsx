"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#04101f]/95 backdrop-blur-xl shadow-2xl"
          : "bg-[#04101f]/70 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <a href="/" className="leading-none">
          <p className="text-3xl font-bold text-white">
            한솔네트웍스
          </p>

          <p className="mt-1 text-xl font-bold text-emerald-500 tracking-wide">
            송도지점
          </p>
        </a>

        {/* Menu */}
        <nav className="hidden lg:flex items-center gap-9 text-sm font-semibold text-white">
          <a href="/" className="transition hover:text-emerald-500">HOME</a>
          <a href="/accident" className="transition hover:text-emerald-500">사고대차</a>
          <a href="/rent" className="transition hover:text-emerald-500">단기렌트</a>
          <a href="/vehicle" className="transition hover:text-emerald-500">보유차량</a>
          <a href="/cases" className="transition hover:text-emerald-500">실제사례</a>
          <a href="/contact" className="transition hover:text-emerald-500">상담문의</a>
          <a href="https://blog.naver.com/songdorentacar" target="_blank" rel="noopener noreferrer" className="transition hover:text-emerald-500">블로그</a>
        </nav>

        {/* Call */}
        <div className="hidden lg:flex items-center gap-3">

          <a
            href="tel:01022213110"
            className="flex items-center gap-2 rounded-full border border-emerald-500 px-5 py-2 text-emerald-500 transition hover:bg-emerald-500 hover:text-black"
          >
            <Phone size={18} />
            전화상담
          </a>

          <a
            href="tel:01022213110"
            className="rounded-full bg-emerald-500 px-6 py-2 font-bold text-black transition"
          >
            010-2221-3110
          </a>

        </div>

      </div>
    </header>
  );
}