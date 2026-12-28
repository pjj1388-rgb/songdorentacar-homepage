"use client";

import { Phone, BookOpen, MapPinned, Store } from "lucide-react";

export default function MobileBar() {
  const items = [
    { href: "tel:01022213110", label: "전화상담", Icon: Phone, external: false },
    { href: "https://blog.naver.com/songdorentacar", label: "블로그", Icon: BookOpen, external: true },
    { href: "https://www.daangn.com/kr/local-profile/so46fy4cm3qr/?referrer=share", label: "당근", Icon: Store, external: true },
    { href: "https://map.naver.com/p/entry/place/1559855268", label: "플레이스", Icon: MapPinned, external: true },
  ];
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white lg:hidden">
      <div className="grid grid-cols-4">
        {items.map(({ href, label, Icon, external }) => (
          <a key={label} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex flex-col items-center justify-center gap-1 py-3 text-slate-900">
            <Icon size={22} className="text-emerald-600" />
            <span className="text-xs font-bold">{label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
