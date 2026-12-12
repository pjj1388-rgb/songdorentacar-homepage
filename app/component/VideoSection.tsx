"use client";

import { useState } from "react";
import { PlayCircle } from "lucide-react";

const youtubeVideos = [
  {
    id: "7HkIyqUvOio",
    title: "인천사고대차 실제 서비스",
  },
  {
    id: "q-GClkKB_Yo",
    title: "사고대차 현장 이야기",
  },
  {
    id: "nmeWLjCn9jc",
    title: "한솔네트웍스 서비스 현장",
  },
];

const naverVideos = [
  {
    url: "https://naver.me/5p0zr4KV",
    title: "사고대차 서비스 영상 01",
  },
  {
    url: "https://naver.me/xPYoyxfC",
    title: "사고대차 서비스 영상 02",
  },
  {
    url: "https://naver.me/xhPVNvNy",
    title: "사고대차 서비스 영상 03",
  },
];

function VideoCard({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#181818]">
      <div className="relative aspect-[9/16] overflow-hidden bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${title} 재생`}
            className="group absolute inset-0 h-full w-full"
          >
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/25">
              <PlayCircle
                size={64}
                className="text-white transition group-hover:scale-110"
              />
            </div>
          </button>
        )}
      </div>

      <div className="p-4 text-center">
        <h3 className="font-bold text-white">{title}</h3>

        <a
          href={`https://www.youtube.com/shorts/${id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm text-gray-400 hover:text-yellow-400"
        >
          유튜브에서 보기
        </a>
      </div>
    </div>
  );
}

export default function VideoSection() {
  const [platform, setPlatform] = useState<"youtube" | "naver">("youtube");

  return (
    <section
      id="video"
      className="bg-gradient-to-b from-black to-[#111111] py-16 md:py-20"
    >
      <div className="mx-auto max-w-5xl px-5">

        <div className="mb-8 text-center">
          <p className="text-sm font-semibold tracking-[5px] text-yellow-400">
            REAL SERVICE VIDEO
          </p>

          <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">
            영상으로 보는 인천사고대차
          </h2>

          <p className="mt-4 leading-relaxed text-gray-400">
            사고현장 출동부터 렌터카 배차, 사고수리 및 출고까지
            <br />
            한솔네트웍스의 실제 서비스 현장을 확인하세요.
          </p>
        </div>

        {/* 플랫폼 선택 버튼 */}

        <div className="mb-8 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setPlatform("youtube")}
            className={`rounded-full px-6 py-3 font-bold transition ${
              platform === "youtube"
                ? "bg-red-600 text-white"
                : "bg-white/10 text-gray-400"
            }`}
          >
            ▶ 유튜브 쇼츠
          </button>

          <button
            type="button"
            onClick={() => setPlatform("naver")}
            className={`rounded-full px-6 py-3 font-bold transition ${
              platform === "naver"
                ? "bg-[#03C75A] text-white"
                : "bg-white/10 text-gray-400"
            }`}
          >
            N 네이버 클립
          </button>
        </div>

        {/* 영상 목록 */}

        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">

          {platform === "youtube"
            ? youtubeVideos.map((video) => (
                <div
                  key={video.id}
                  className="w-[78%] shrink-0 snap-center md:w-full"
                >
                  <VideoCard
                    id={video.id}
                    title={video.title}
                  />
                </div>
              ))
            : naverVideos.map((video, index) => (
                <a
                  key={video.url}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-[78%] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/10 bg-[#181818] md:w-full"
                >
                  <div className="flex aspect-[9/16] flex-col items-center justify-center gap-5 bg-gradient-to-b from-[#123b29] to-black">

                    <span className="text-xl font-black tracking-widest text-[#03C75A]">
                      NAVER CLIP
                    </span>

                    <PlayCircle
                      size={72}
                      className="text-white"
                    />

                    <span className="text-sm text-gray-300">
                      서비스 영상 {index + 1}
                    </span>

                    <span className="rounded-full bg-[#03C75A] px-5 py-2 text-sm font-bold text-white">
                      영상 보러가기
                    </span>

                  </div>

                  <div className="p-4 text-center">
                    <h3 className="font-bold text-white">
                      {video.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-400">
                      네이버 클립에서 재생
                    </p>
                  </div>
                </a>
              ))}

        </div>

        <p className="mt-2 text-center text-sm text-gray-500 md:hidden">
          좌우로 넘겨 더 많은 영상을 확인하세요.
        </p>

        {platform === "youtube" && (
          <div className="mt-8 flex justify-center">
            <a
              href="https://www.youtube.com/@인천렌트카/shorts"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-full bg-red-600 px-8 py-4 font-bold text-white transition hover:bg-red-700"
            >
              <PlayCircle size={24} />
              유튜브 영상 더보기
            </a>
          </div>
        )}

      </div>
    </section>
  );
}