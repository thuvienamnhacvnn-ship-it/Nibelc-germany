"use client";

import { useGiamChuyenDong } from "@/components/ui/TechText";
import { useEffect, useRef, useState } from "react";

/**
 * NỀN HERO
 *
 * Hai bản: ngang cho desktop, dọc cho điện thoại. Chọn bằng matchMedia rồi
 * mới gắn thẻ, nên máy nào cũng chỉ tải đúng một bản — không nạp cả hai như
 * cách dùng hai thẻ rồi ẩn bằng CSS.
 *
 * `DUNG_ANH` áp cho DESKTOP: Sếp chọn ảnh tĩnh cho bản ngang; đổi về `false`
 * là quay lại video. Bản ĐIỆN THOẠI luôn chạy video dọc 9:16 — Sếp chốt vậy.
 *
 * Ảnh poster hiện ngay trong lúc video còn tải, và cũng là thứ duy nhất hiện
 * khi người dùng bật "giảm chuyển động": lúc đó không phát video nữa.
 */
// Sếp 16/10: desktop chạy video Grok "Đức thời AI" (lặp liền mạch) thay ảnh tĩnh.
const DUNG_ANH = false;

export function HeroVideo({
  anh = "/assets/home/hero-anh.jpg",
  anhDoc = "",
  anhThiep,
  anhThiepDoc,
}: {
  /** ảnh nền bản máy tính — nhân viên đổi được ở mục "Banner trang chủ" */
  anh?: string;
  /** ảnh nền bản điện thoại; RỖNG (mặc định) = chạy video dọc như Sếp chốt */
  anhDoc?: string;
  /** Tạm thời (thiệp chúc): ảnh cố định thay video cho mọi khổ màn */
  anhThiep?: string;
  /** bản dọc của ảnh trên, dùng cho điện thoại */
  anhThiepDoc?: string;
}) {
  if (anhThiep) {
    return (
      <picture>
        {anhThiepDoc && <source media="(max-width: 1023px)" srcSet={anhThiepDoc} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={anhThiep} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      </picture>
    );
  }
  const [dien, setDien] = useState<null | boolean>(null);
  const imLang = useGiamChuyenDong();
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const dat = () => setDien(mq.matches);
    dat();
    mq.addEventListener("change", dat);


    return () => mq.removeEventListener("change", dat);
  }, []);

  // Chưa biết khổ màn thì chưa tải gì cả, tránh tải nhầm bản nặng
  if (dien === null) return <div className="absolute inset-0 -z-20 bg-[var(--nb-navy-900)]" aria-hidden="true" />;

  const ten = dien ? "hero-ai-mobile" : "hero-ai-desktop";
  const poster = `/assets/home/video/${ten}-poster.jpg`;
  // Điện thoại chỉ dùng ảnh tĩnh khi nhân viên CHỦ ĐỘNG chọn một tấm trong
  // trang quản trị; chưa chọn thì giữ video.
  const anhTinh = dien ? anhDoc : anh;

  if (anhTinh && (dien || DUNG_ANH)) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={anhTinh}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ filter: "brightness(1.1) saturate(1.06)" }}
      />
    );
  }

  if (imLang) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={poster} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover" />
    );
  }

  return (
    <video
      ref={video}
      className="absolute inset-0 -z-20 h-full w-full object-cover"
      style={{ filter: "brightness(1.14) saturate(1.08)" }}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={`/assets/home/video/${ten}.webm`} type="video/webm" />
      <source src={`/assets/home/video/${ten}.mp4`} type="video/mp4" />
    </video>
  );
}
