"use client";

import { useState } from "react";
import { CarFront, Phone, MapPin } from "lucide-react";

const inputClass =
  "w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-base text-gray-900 outline-none placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20";

const labelClass = "mb-1.5 block text-sm font-bold text-gray-700";

export default function DispatchForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [car, setCar] = useState("");
  const [insurer, setInsurer] = useState("");
  const [receipt, setReceipt] = useState("");
  const [address, setAddress] = useState("");
  const [age, setAge] = useState("");
  const [locating, setLocating] = useState(false);

  const useCurrentLocation = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        const { latitude, longitude } = pos.coords;
        setAddress(
          `현재 위치 (위도 ${latitude.toFixed(5)}, 경도 ${longitude.toFixed(5)})`
        );
      },
      () => setLocating(false),
      { timeout: 8000 }
    );
  };

  const submit = () => {
    const body = [
      "[사고대차 즉시 신청]",
      `이름: ${name}`,
      `연락처: ${phone}`,
      `사고차종: ${car}`,
      `보험사: ${insurer}`,
      `접수번호: ${receipt}`,
      `차량받을주소: ${address}`,
      `나이: ${age}`,
    ].join("\n");
    window.location.href = `sms:01022213110?&body=${encodeURIComponent(body)}`;
  };

  const ready = name && phone && car && address;

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="rounded-3xl border border-emerald-600/15 bg-white p-6 shadow-xl shadow-emerald-600/5 md:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white">
            <CarFront className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-black text-gray-900">
              사고대차 즉시 신청
            </h1>
            <p className="text-sm text-gray-500">
              접수번호만 알려주시면 가까운 차량이 바로 출발합니다.
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-4">
          <div>
            <label className={labelClass} htmlFor="dispatch-name">
              이름
            </label>
            <input
              id="dispatch-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="예: 홍길동"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="dispatch-phone">
              연락처
            </label>
            <input
              id="dispatch-phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="예: 010-0000-0000"
              inputMode="tel"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="dispatch-car">
              사고 차종
            </label>
            <input
              id="dispatch-car"
              value={car}
              onChange={(e) => setCar(e.target.value)}
              placeholder="예: 쏘렌토"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="dispatch-insurer">
                보험사
              </label>
              <input
                id="dispatch-insurer"
                value={insurer}
                onChange={(e) => setInsurer(e.target.value)}
                placeholder="예: 삼성화재"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="dispatch-receipt">
                접수번호
              </label>
              <input
                id="dispatch-receipt"
                value={receipt}
                onChange={(e) => setReceipt(e.target.value)}
                placeholder="보험 접수번호"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="dispatch-address">
              차량 받을 주소 / 위치
            </label>
            <input
              id="dispatch-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="예: 인천 연수구 송도동 112 앞"
              className={inputClass}
            />
            <button
              type="button"
              onClick={useCurrentLocation}
              className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 px-4 py-2 text-sm font-bold text-emerald-600 transition hover:bg-emerald-50"
            >
              <MapPin className="h-4 w-4" />
              {locating ? "위치 확인 중..." : "현재 위치로 입력"}
            </button>
          </div>

          <div>
            <label className={labelClass} htmlFor="dispatch-age">
              나이
            </label>
            <input
              id="dispatch-age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="예: 41"
              inputMode="numeric"
              className={inputClass}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={submit}
          disabled={!ready}
          className="mt-7 w-full rounded-2xl bg-orange-500 py-4 text-lg font-bold text-white shadow-lg shadow-orange-500/30 transition enabled:hover:bg-orange-400 disabled:opacity-40"
        >
          문자로 즉시 신청하기
        </button>
        <p className="mt-3 text-center text-xs leading-relaxed text-gray-500">
          버튼을 누르면 신청 내용이 채워진 문자 앱이 열립니다.
          <br />
          보내기만 눌러주시면 바로 확인하고 연락드립니다.
        </p>

        <a
          href="tel:01022213110"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-600/30 py-4 text-lg font-bold text-emerald-600 transition hover:bg-emerald-50"
        >
          <Phone className="h-5 w-5" />
          전화로 신청 010-2221-3110
        </a>
        <p className="mt-3 text-center text-sm font-semibold text-gray-600">
          인천 전 지역 24시간 출장 배차
        </p>
      </div>
    </div>
  );
}
