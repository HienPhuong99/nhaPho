# nhaPho

Nhà phố 4,2 × 18 m, 2 tầng, mái tôn. Bản vẽ **Final 1** (01/11/2026), chờ chủ đầu tư duyệt.

| Trang | Link |
|---|---|
| Mặt bằng, mặt cắt A–A | https://hienphuong99.github.io/nhaPho/ |
| Mặt đứng và 3 bảng màu mặt tiền | https://hienphuong99.github.io/nhaPho/mat-dung.html |
| Bố trí cột, máy lạnh, ổ điện | https://hienphuong99.github.io/nhaPho/cot-dien.html |
| Phương án sân trước, lồng sắt kín để xe và thú cưng khi mua thêm 3,5 m đất (chưa chốt) | https://hienphuong99.github.io/nhaPho/cong-truoc.html |
| Phương án lồng sắt kín trùm sân trước (2 kiểu mái, có 3D) | https://hienphuong99.github.io/nhaPho/long-sat.html |
| Mô hình 3D | https://hienphuong99.github.io/nhaPho/3d.html |
| Đi bộ trong nhà 3D | https://hienphuong99.github.io/nhaPho/di-bo.html |
| Mô phỏng nắng theo ngày giờ (mặt tiền 224° Tây Nam), giếng trời ô thang; video `video/Phim_Nang.mp4` | https://hienphuong99.github.io/nhaPho/nang.html |
| So 2 phương án cửa sổ PN2, PN3 trên lầu (hiện tại / đề xuất kết hợp, chưa chốt); video [tải MP4](https://github.com/HienPhuong99/nhaPho/raw/main/video/Phim_Cua_So.mp4) | https://hienphuong99.github.io/nhaPho/cua-so.html |
| Bản vẽ kết hợp 2 phương án chỉnh cửa sổ PN2, PN3 (đề xuất, chưa chốt); PDF `vechoichoi/Ban_Ve_Cua_So_Ket_Hop_22-11-2026.pdf` | https://hienphuong99.github.io/nhaPho/ban-ve-cua-so-ket-hop.html |
| Bản vẽ lắp máy hút mùi Whirlpool AKR4985 (90 cm) ở bếp, 1 tờ A4 gửi thợ điện, thợ tủ bếp, thợ lắp máy; PDF `vechoichoi/Ban_Ve_Hut_Mui_Bep_01-01-2027.pdf` | https://hienphuong99.github.io/nhaPho/ban-ve-hut-mui.html |
| Phim giải thích phương án kết hợp cửa sổ cho người không chuyên (người, cửa lật, gió, nắng); video [tải MP4](https://github.com/HienPhuong99/nhaPho/raw/main/video/Phim_Cua_So_Ket_Hop.mp4) | https://hienphuong99.github.io/nhaPho/phim-cua-so-ket-hop.html |
| Phim tham khảo phương án cửa sổ PN2, PN3 mở ra hành lang (bít 2 cửa sổ ô thang; được, mất, nắng, gió, so 3 phương án); video [tải MP4](https://github.com/HienPhuong99/nhaPho/raw/main/video/Phim_Cua_So_Hanh_Lang.mp4) | https://hienphuong99.github.io/nhaPho/phim-cua-so-hanh-lang.html |
| Phim xem màu sơn trong nhà (trắng ngà và các màu ghép) trên hiện trạng công trình: gạch đã ốp, cầu thang 3 vế, trần giật cấp, bật đủ đèn; video [tải MP4](https://github.com/HienPhuong99/nhaPho/raw/main/video/Phim_Mau_Son.mp4) | https://hienphuong99.github.io/nhaPho/phim-tham-quan.html?mau |
| Bản vẽ tham khảo phương án cửa sổ PN2, PN3 mở ra hành lang (mặt bằng lầu hiện tại / ra hành lang, mặt đứng trong 4 tường đổi, bảng so 3 phương án); PDF `vechoichoi/Ban_Ve_Cua_So_Hanh_Lang_22-11-2026.pdf` | https://hienphuong99.github.io/nhaPho/ban-ve-cua-so-hanh-lang.html |
| Phiếu khảo sát lần 3: cấp thoát nước (chờ trả lời; lần 2 đã điền nằm trong `vechoichoi`) | https://hienphuong99.github.io/nhaPho/khaosat.html |

Bộ bản vẽ PDF `Ban_Ve_Final_1_Bo_Sung_02-11-2026.pdf` (bản mới nhất; `Ban_Ve_Final_1.pdf` là bản đã gửi chủ đầu tư), video, kết quả khảo sát và 2 phiếu đã điền: thư mục [`vechoichoi`](vechoichoi).

Mã nguồn: `mat-bang.js` (dữ liệu và hàm vẽ mặt bằng, mặt cắt), `mat-bang.css` (màu, ký hiệu), `mo-hinh-3d.js` (mô hình 3D dùng chung cho `3d.html` và `di-bo.html`), `bia.html` (trang bìa của bộ PDF). PDF in từ `bia.html`, `index.html`, `mat-dung.html`, `cot-dien.html`, `cong-truoc.html` (khổ A4, theo `@media print` của từng trang) rồi gộp theo thứ tự khai trong `banve.json`, bằng plugin [banve-kit](https://github.com/HienPhuong99/banve-kit) (skill `banve:pdf`: `build-pdf.mjs`, `diff-pdf.mjs`, `render.mjs`).
