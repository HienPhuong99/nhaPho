/* Vị trí mặt trời (sai số ~0,5°, đủ cho bóng đổ) cho nang.html. Chạy `node mat-troi.js` để tự kiểm.
   Toạ độ đo bằng la bàn iPhone tại nhà: 10°57′17″ B, 106°53′24″ Đ (P. Long Bình, Đồng Nai), giờ UTC+7. */
const VI_TRI = { lat: 10 + 57 / 60 + 17 / 3600, lon: 106 + 53 / 60 + 24 / 3600, tz: 7 };
// ngay 'YYYY-MM-DD', gio là giờ địa phương dạng thập phân (9.5 = 9:30) → { alt: độ cao (°), az: phương vị từ Bắc theo chiều kim đồng hồ (°) }
function matTroi(ngay, gio, { lat, lon, tz } = VI_TRI) {
  const [y, m, d] = ngay.split('-').map(Number), r = Math.PI / 180;
  const n = (Date.UTC(y, m - 1, d) + (gio - tz) * 3600e3) / 864e5 + 2440587.5 - 2451545;   // ngày kể từ J2000
  const g = (357.529 + .98560028 * n) * r;
  const L = (280.459 + .98564736 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * r;
  const e = (23.439 - 3.6e-7 * n) * r;
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L));
  const H = ((18.697374558 + 24.06570982441908 * n) * 15 + lon) * r - ra, p = lat * r;
  const alt = Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.sin(H) * Math.cos(dec), Math.sin(dec) * Math.cos(p) - Math.cos(dec) * Math.sin(p) * Math.cos(H));
  return { alt: alt / r, az: (az / r + 360) % 360 };
}

if (typeof module !== 'undefined' && require.main === module) {
  const near = (a, b, tol, msg) => { if (Math.abs(a - b) > tol) throw new Error(`${msg}: ${a.toFixed(2)} ≠ ${b} ± ${tol}`); };
  // giữa trưa xuân phân: độ cao ≈ 90 − vĩ độ, hướng Nam
  let best = { alt: -90 };
  for (let h = 11; h < 13; h += 1 / 60) { const s = matTroi('2026-03-20', h); if (s.alt > best.alt) best = { ...s, h }; }
  near(best.alt, 90 - VI_TRI.lat, 0.6, 'trưa xuân phân, độ cao');
  near(best.h, 11.88, 0.15, 'giờ trưa thật (≈ 11:53)');
  // hạ chí: mặt trời mọc lệch Bắc (≈ 66°), giữa trưa ở phía Bắc, cao ≈ 77,5°
  const mocHC = [...Array(240)].map((_, i) => matTroi('2026-06-21', 4 + i / 60)).find(s => s.alt > 0);
  near(mocHC.az, 66, 1.5, 'hạ chí, phương vị lúc mọc');
  near(matTroi('2026-06-21', 11.85).alt, 77.5, 0.8, 'hạ chí, độ cao trưa');
  // đông chí giữa trưa: phía Nam, cao ≈ 55,6°
  near(matTroi('2026-12-21', 11.8).alt, 55.6, 0.8, 'đông chí, độ cao trưa');
  near(matTroi('2026-12-21', 11.8).az, 180, 4, 'đông chí, phương vị trưa');
  console.log('mat-troi.js: OK');
}
