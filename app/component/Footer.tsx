import {
  Phone,
  MapPin,
  Clock3,
  BookOpen,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#04101f]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-3">

          {/* 회사 */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              한솔<span className="text-emerald-500">네트웍스</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              송도사고대차 · 인천사고대차 · 보험대차 · 단기렌트 전문
              <br />
              사고현장 출동부터 사고수리 지원,
              <br />
              차량 검수 및 출고까지 원스톱 사고처리.
              <br />
              신차급 차량과 프리미엄 서비스를 제공합니다.
            </p>
          </div>

          {/* 정보 */}
          <div className="space-y-5">
            <div className="flex gap-3">
              <Phone className="text-emerald-500" />
              <span className="text-gray-300">
                010-2221-3110
              </span>
            </div>

            <div className="flex gap-3">
              <MapPin className="text-emerald-500" />
              <span className="text-gray-300">
                인천 연수구 송도동 112 상가 102호
                <br />
                송도·인천 전 지역 출장 배차 및 회수
                <br />
                연수구 · 남동구 · 미추홀구 · 서구
                <br />
                부평구 · 계양구 · 중구 · 동구
                <br />
                송도 · 청라 · 검단 · 영종도
              </span>
            </div>

            <div className="flex gap-3">
              <Clock3 className="text-emerald-500" />
              <span className="text-gray-300">
                365일 24시간 사고대차 상담
              </span>
            </div>
          </div>

          {/* 링크 */}
          <div className="space-y-4">
            <a
              href="https://blog.naver.com/songdorentacar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white font-bold hover:text-emerald-400 transition"
            >
              <BookOpen size={18} />
              네이버 블로그
            </a>

            <a
              href="https://map.naver.com/p/entry/place/1559855268"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-white font-bold hover:text-emerald-400 transition"
            >
              📍 네이버 플레이스
            </a>

            <a
              href="https://www.daangn.com/kr/local-profile/so46fy4cm3qr/?referrer=share"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-white font-bold hover:text-emerald-400 transition"
            >
              당근마켓
            </a>
          </div>

        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} 한솔네트웍스 박종진.
          All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
