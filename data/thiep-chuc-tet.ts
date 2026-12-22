/*
 * THIỆP CHÚC TẾT 2027 — tạm thời trên trang chủ.
 * HẾT LỄ, KHÔI PHỤC: đặt bat: false (hoặc điền ngày vào het) là trang về đúng bản cũ.
 * Bản gốc lưu ở D:\Work\Nibelc\Sao-luu-truoc-thiep-2026-12-22 và git tag truoc-thiep-2026-12-22.
 */
/**
 * THIỆP CHÚC GIÁNG SINH – NĂM MỚI (tạm thời, Sếp 22/12/2026).
 * Khi `bat = true`, trang chủ CHỈ hiện tấm thiệp này (các khối ĐỐI TÁC UY TÍN,
 * đơn hàng nổi bật, chương trình… được ẩn, không xoá). Muốn trả lại trang chủ
 * như cũ: đổi `bat` thành false (hoặc đặt `het` là ngày đã qua) rồi build lại.
 */
export const THIEP_CHUC_TET = {
  bat: true,
  /** Tự tắt sau ngày này (giờ Đức, hết ngày). Để chuỗi rỗng nếu không muốn tự tắt. */
  het: "",
  logoNibelc: "/thiep/logo-nibelc-germany.svg",
  logoVietDuc: "/thiep/logo-vietduc.png",
  nen: "/thiep/nen-thiep.jpg",
  nenDoc: "/thiep/nen-thiep-doc.jpg", // nền thiệp dọc cho điện thoại
  nenHeroDoc: "/thiep/nen-hero-ngay-doc.jpg", // bản dọc cho điện thoại
  nenHero: "/thiep/nen-hero-ngay.jpg", // ảnh nền hero (Berlin ban ngày, tuyết) thay video khi thiệp bật
  doan1:
    "Zu Weihnachten und zum Jahreswechsel wünschen die NIBELC Group und die VIET DUC Group allen geschätzten Geschäftspartnern, Kunden und ihren Familien Gesundheit, Glück, Wohlstand und viel Erfolg im neuen Jahr 2027.",
  doan2:
    "Wir danken Ihnen herzlich für Ihr Vertrauen und die gute Zusammenarbeit und freuen uns auf eine weiterhin erfolgreiche und langfristige Partnerschaft!",
  ky: "NIBELC Group & VIET DUC Group",
} as const;

export function thiepDangBat(): boolean {
  if (!THIEP_CHUC_TET.bat) return false;
  if (!THIEP_CHUC_TET.het) return true;
  const hetNgay = new Date(`${THIEP_CHUC_TET.het}T23:59:59+01:00`).getTime();
  return Date.now() <= hetNgay;
}
