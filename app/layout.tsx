import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://songdorentacar.co.kr"),

  title: {
    default: "송도사고대차 · 인천사고대차 24시간 | 한솔네트웍스 송도지점",
    template: "%s | 한솔네트웍스",
  },

  description:
    "송도사고대차 · 인천사고대차 24시간 전문 한솔네트웍스 송도지점. 교통사고 현장출동, 보험대차, 사고수리 지원, 차량 검수 및 출고 딜리버리까지 원스톱 사고처리. 인천 연수구 송도동 112, 신차급 금연차량 보유 및 단기렌트·월렌트 서비스.",

  keywords: [
    "송도사고대차",
    "인천사고대차",
    "인천보험대차",
    "인천교통사고렌트카",
    "인천사고렌트",
    "인천24시사고대차",
    "인천렌트카",
    "인천단기렌트",
    "인천사고수리",
    "청라사고대차",
    "검단사고대차",
    "부평사고대차",
    "계양구사고대차",
    "남동구사고대차",
    "미추홀구사고대차",
    "연수구사고대차",
    "서구사고대차",
    "영종도사고대차",
    "송도단기렌트",
    "송도렌트카",
    "한솔네트웍스",
    "카니발렌트",
    "그랜저렌트",
    "제네시스G80렌트",
    "벤츠렌트",
  ],

  openGraph: {
    title: "송도사고대차 · 인천사고대차 24시간 | 한솔네트웍스 송도지점",
    description:
      "사고현장 출동부터 보험대차, 사고수리 지원, 검수 및 출고까지. 송도·인천 전 지역 원스톱 사고처리 서비스. 24시간 상담 010-2221-3110",
    url: "https://songdorentacar.co.kr",
    siteName: "한솔네트웍스 송도지점",
    locale: "ko_KR",
    type: "website",

    images: [
      {
        url: "/hero/hero.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
