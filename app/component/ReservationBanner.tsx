"use client";

import { useState } from "react";
import { X, CarFront } from "lucide-react";

export default function ReservationBanner() {
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const submit = () => {
    const body = [
      "[사고대차 예약]",
      `사고차종: ${car}`,
      `나이: ${age}`,
      `차량받을주소: ${address}`,
      `연락처: ${phone}`,
    ].join("\n");
    window.location.href = `sms:01022213110?&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed right-4 bottom-28 z-50 flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 font-bold text-white shadow-orange-500/40 shadow-2xl transition md:bottom-6"
      >
        <CarFront className="h-5 w-5" />
        사고대차 예약
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-4 md:items-center">
          <div className="w-full max-w-md rounded-xl bg-[#0a2340] p-6 text-white shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-2xl font-bold">사고대차 예약</h3>
                <p className="mt-1 text-sm text-gray-400">
                  로그인 없이 간단히 남겨주세요.
                </p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="닫기">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-6 space-y-3">
              <input
                value={car}
                onChange={(e) => setCar(e.target.value)}
                placeholder="사고차종 (예: 쏘렌토)"
                className="w-full rounded-2xl border border-white/10 bg-[#06182e] px-4 py-3 outline-none placeholder:text-gray-500 focus:border-emerald-500"
              />
              <input
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="나이 (예: 41)"
                inputMode="numeric"
                className="w-full rounded-2xl border border-white/10 bg-[#06182e] px-4 py-3 outline-none placeholder:text-gray-500 focus:border-emerald-500"
              />
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="차량받을주소"
                className="w-full rounded-2xl border border-white/10 bg-[#06182e] px-4 py-3 outline-none placeholder:text-gray-500 focus:border-emerald-500"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="연락처 (예: 010-0000-0000)"
                inputMode="tel"
                className="w-full rounded-2xl border border-white/10 bg-[#06182e] px-4 py-3 outline-none placeholder:text-gray-500 focus:border-emerald-500"
              />
            </div>

            <button
              onClick={submit}
              disabled={!car || !age || !address || !phone}
              className="mt-5 w-full rounded-2xl bg-emerald-500 py-4 text-lg font-bold text-black transition enabled:hover:bg-emerald-400 disabled:opacity-40"
            >
              문자로 예약 보내기
            </button>
            <p className="mt-3 text-center text-xs text-gray-500">
              버튼을 누르면 문자 앱이 열리고, 보내기만 누르면 예약이 접수됩니다.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
