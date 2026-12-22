import { THIEP_CHUC_TET as T } from "@/data/thiep-chuc-tet";

/**
 * Tấm thiệp chúc ngang trên trang chủ. Nền do ChatGPT dựng (không chữ); chữ và
 * logo đặt bằng HTML để sắc nét, đọc được trên mọi màn hình. Cỡ chữ tính theo
 * bề rộng tấm thiệp (cqw) nên tỉ lệ luôn giống bản thiết kế.
 */
export function ThiepChucTet() {
  return (
    <div className="thiep-khung" aria-label="Weihnachts- und Neujahrsgruß">
      <article className="thiep" style={{ ["--nen" as string]: `url(${T.nen})`, ["--nen-doc" as string]: `url(${T.nenDoc})` }}>
        <div className="thiep-dau">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={T.logoNibelc} alt="NIBELC GmbH" className="thiep-logo thiep-logo-trai" />
          <h2 className="thiep-tieude">
            <span>MERRY CHRISTMAS AND<br />HAPPY NEW YEAR!</span>
            <span className="thiep-nam"><i aria-hidden="true" />2027<i aria-hidden="true" /></span>
          </h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={T.logoVietDuc} alt="VIET DUC Group" className="thiep-logo thiep-logo-phai" />
        </div>
        <div className="thiep-chu">
          <p>{T.doan1}</p>
          <p>{T.doan2}</p>
          <p className="thiep-ky">{T.ky}</p>
        </div>
      </article>
      <style>{`
        .thiep-khung{width:min(640px,88vw)}
        @media (min-width:1024px){.thiep-khung{width:min(640px,43vw)}}
        @media (min-width:1280px){.thiep-khung{width:min(640px,47vw)}}
        .thiep{container-type:inline-size;position:relative;width:100%;aspect-ratio:8/7;border-radius:2.4cqw;overflow:hidden;
          background-color:#fbf1e6;background-image:var(--nen);background-size:cover;background-position:50% 100%;box-shadow:0 18px 60px rgba(0,0,0,.4)}
        .thiep-dau{position:absolute;left:4cqw;right:4cqw;top:4.2cqw;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;column-gap:2cqw}
        .thiep-logo{display:block;width:100%;max-height:11cqw;object-fit:contain}
        .thiep-logo-trai{object-position:left center}.thiep-logo-phai{object-position:right center}
        .thiep-tieude{margin:0;text-align:center;font-family:var(--font-display),Georgia,serif;color:#16255a}
        .thiep-tieude>span:first-child{display:block;font-size:4cqw;line-height:1.16;font-weight:800;letter-spacing:.01em}
        .thiep-nam{display:flex;align-items:center;justify-content:center;gap:2.4cqw;margin-top:.8cqw;font-size:4.4cqw;line-height:1.1;font-weight:700;color:#b98a2e}
        .thiep-nam i{display:block;width:9cqw;height:1px;background:#c9a24d}
        .thiep-chu{position:absolute;left:50%;top:24cqw;transform:translateX(-50%);width:84cqw;text-align:center;color:#131427;
          font-family:var(--font-display),Georgia,serif}
        .thiep-chu p{margin:0 0 1.5cqw;font-size:2.5cqw;line-height:1.5;font-weight:500;text-wrap:balance}
        .thiep-chu .thiep-ky{margin:2.2cqw 0 0;font-size:2.2cqw;font-weight:700;letter-spacing:.14em;text-transform:uppercase;line-height:1.4}
        .thiep-chu .thiep-ky::before{content:"";display:block;width:9cqw;height:1px;margin:0 auto 1.3cqw;background:#c9a24d}
        @media (max-width:720px){
          .thiep-khung{width:92vw}
          .thiep{aspect-ratio:3/4;min-height:0;background-image:var(--nen-doc);background-position:50% 100%}
          .thiep-dau{top:20px;left:14px;right:14px;column-gap:6px}
          .thiep-logo{max-height:34px}
          .thiep-tieude>span:first-child{font-size:15px}
          .thiep-nam{font-size:17px;gap:8px;margin-top:3px}.thiep-nam i{width:22px}
          .thiep-chu{position:relative;left:auto;top:auto;transform:none;width:auto;margin:0;padding:104px 16px 0}
          .thiep-chu p{font-size:13.6px;margin-bottom:10px;line-height:1.55}
          .thiep-chu .thiep-ky{font-size:11.5px;margin-top:12px}
        }
      `}</style>
    </div>
  );
}
