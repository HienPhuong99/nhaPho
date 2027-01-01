/* Phim xem màu sơn trong nhà với gạch chủ nhà chọn: phim-tham-quan.html?mau
   Dùng lại cảnh 3D và đồ đạc của phim-tham-quan.html, chỉ thay sơn, gạch, ánh sáng, máy quay và chữ.
   Gạch ốp, cầu thang, trần dựng theo ảnh và video công trình chủ nhà gửi: gạch xám bóng 80 × 40 ốp cao 1,2 m mọi phòng, vách ô thang
   ốp kín tới sàn lầu, thang 3 vế 2 chiếu nghỉ góc, trần thạch cao giữa lõm. Số bậc từng vế (8 + 6 + 8) đếm theo ảnh, chưa đo.
   Sửa màu: MAU (mã sơn), TUONG (màu thử trên tường sofa), CANH (cảnh quay, chữ).
   Dựng MP4: QUERY=mau node phim-tham-quan-render.mjs video/Phim_Mau_Son.mp4 */
const MAU = {
  nga: ['Trắng ngà', '#F3EEE4'], be: ['Be xám', '#D8CBB8'], reu: ['Xanh rêu nhạt', '#BCC4AE'],
  xanh: ['Xanh xám khói', '#A9B6BE'], dat: ['Hồng đất nhạt', '#D9B5A0'], kem: ['Kem vàng nhạt', '#F1E4C8'], tran: ['Trắng hơi ấm', '#F9F8F4'],
};
// Màu thử lần lượt trên tường sau sofa; 3 tường còn lại luôn trắng ngà
const TUONG = [
  ['nga', 'Sáng nhất, cân lại mảng gạch xám bên dưới'],
  ['be', 'Ấm hơn, hợp đồ gỗ (nên chọn nếu muốn điểm nhấn)'],
  ['reu', 'Dịu mắt, hợp cây xanh và gỗ'],
  ['xanh', 'Cùng tông gạch ốp, mát nhưng dễ lạnh và tối'],
  ['dat', 'Ấm nhất, nổi bật; chỉ nên sơn một mảng'],
];
const BUOC = 3.4, T_SO = 11;     // mỗi màu 3,4 s, bắt đầu ở giây 11
const T_SAU = T_SO + BUOC * TUONG.length;
const L2 = 3.79;
// [giây đầu, giây cuối, vị trí đầu, vị trí cuối, điểm nhìn đầu, điểm nhìn cuối, góc mở, tên, dòng phụ, các ô màu]
const CANH = [
  [0, 5.5, [2.55, 1.6, .35], [2.75, 1.58, 1.3], [2.0, 1.15, 5.2], [2.0, 1.1, 5.4], 66, 'Phòng khách', 'Gạch ốp cao 1,2 m, phía trên sơn trắng ngà', ['nga', 'op', 'am8804']],
  [5.5, T_SO, [2.9, 1.5, 5.5], [2.75, 1.35, 4.7], [2.2, .1, 2.6], [2.3, .1, 2.1], 60, 'Nền AM 8804', 'Gạch bóng 80 × 80, vân đá xám nhạt', ['am8804', 'nga']],
  [T_SO, T_SAU, [3.55, 1.55, 4.75], null, [.75, 1.2, 2.55], null, 66, 'Tường sau sofa', '', null],
  [T_SAU, T_SAU + 4.2, [1.45, 1.5, .75], [1.45, 1.48, 1.35], [4.1, 1.05, 3.5], [4.1, 1.05, 3.9], 64, 'Tường TV', 'Tường trên gạch sơn trắng ngà', ['nga', 'op']],
  [T_SAU + 4.2, T_SAU + 8.8, [3.45, 1.6, 4.3], [3.5, 1.62, 5.0], [1.2, 1.75, 7.6], [1.1, 1.9, 7.7], 74, 'Cầu thang', 'Vách ốp kín tới sàn lầu, phía trên trắng ngà cho sáng', ['op', 'nga']],
  [T_SAU + 8.8, T_SAU + 13, [3.5, 1.58, 8.95], [3.5, 1.56, 9.6], [1.2, 1.1, 11.3], [1.1, 1.1, 11.5], 66, 'Bếp, bàn ăn', 'Sơn cùng màu phòng khách cho liền nhà', ['nga', 'am8804']],
  [T_SAU + 13, T_SAU + 17.2, [2.95, 1.6, 13.25], [2.95, 1.55, 13.5], [.7, .95, 15.3], [.6, .95, 15.5], 68, 'Phòng ngủ 1', 'Phòng ít sáng: chỉ tường đầu giường đậm hơn', ['nga', 'be']],
  [T_SAU + 17.2, T_SAU + 20.8, [3.1, 1.6, 17.1], [2.95, 1.58, 17.12], [.3, .95, 17.3], [.3, .95, 17.3], 76, 'Toilet', 'Lux4200 cao 2,4 m, phía trên sơn sáng cho đỡ tối', ['lux4200', 'nga']],
  [T_SAU + 20.8, T_SAU + 25, [2.95, L2 + 1.6, 2.4], [2.95, L2 + 1.55, 2.65], [.7, L2 + .95, 5.0], [.6, L2 + .95, 5.1], 68, 'Phòng ngủ 2', 'Đầu giường xanh rêu nhạt, dịu mắt', ['nga', 'reu']],
  [T_SAU + 25, T_SAU + 29.2, [2.95, L2 + 1.6, 10.3], [2.95, L2 + 1.55, 10.8], [.6, L2 + .95, 13.6], [.5, L2 + .95, 13.8], 66, 'Phòng ngủ 3', 'Đầu giường xanh xám khói, hợp nền gạch', ['nga', 'xanh']],
  [T_SAU + 29.2, T_SAU + 33.4, [2.9, L2 + 1.5, -.35], [2.6, L2 + 1.48, -.3], [1.8, L2 + 1.15, 1.9], [1.8, L2 + 1.15, 1.9], 70, 'Phòng thờ', 'Kem vàng nhạt, ấm với gỗ và đèn vàng', ['kem', 'am8804']],
  [T_SAU + 33.4, T_SAU + 40.6, [3.55, 1.55, 4.75], null, [.75, 1.2, 2.55], null, 66, '', '', null],
];
const TEN_GACH = { am8804: ['Gạch nền', 'AM 8804'], op: ['Gạch ốp', 'đã lát, 80 × 40'], lux4200: ['Gạch toilet', 'Lux4200'] };

window.phimMauSon = async ({ scene, camera, composer, renderer, sun, lights, fm, fb, cyl, FUR, SAN, rugMesh, IS_RENDER }) => {
  const DUR = window.DUR = CANH[CANH.length - 1][1];
  window.CLICK_TIMES = TUONG.map((_, i) => T_SO + i * BUOC).slice(1);
  const lin = c => new THREE.Color(c).convertSRGBToLinear();
  const son = k => new THREE.MeshStandardMaterial({ color: lin(MAU[k][1]), roughness: .92 });

  // ---------- gạch ----------
  const img = {};
  await Promise.all(Object.entries(GACH).map(async ([k, src]) => { const i = new Image(); i.src = src; await i.decode(); img[k] = i; }));
  // ghép nx × ny viên (xoay, lật cho vân khỏi lặp) và kẻ ron; w, h: cỡ viên (m)
  function gach(k, w, h, nx, ny, ron, o, xoay = 1) {
    const P = img[k].width, Q = img[k].height, c = document.createElement('canvas'); c.width = P * nx; c.height = Q * ny;
    const x = c.getContext('2d');
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      x.save(); x.translate((i + .5) * P, (j + .5) * Q); if (xoay && (i + j) % 2) x.rotate(Math.PI);
      x.drawImage(img[k], -P / 2, -Q / 2, P, Q); x.restore();
    }
    x.strokeStyle = ron; x.lineWidth = P / w * .003;
    for (let i = 0; i <= nx; i++) { x.beginPath(); x.moveTo(i * P, 0); x.lineTo(i * P, c.height); x.stroke(); }
    for (let j = 0; j <= ny; j++) { x.beginPath(); x.moveTo(0, j * Q); x.lineTo(c.width, j * Q); x.stroke(); }
    return (a, b) => {      // a × b: cỡ mảng (m)
      const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 16;
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(a / (w * nx), b / (h * ny));
      return new THREE.MeshStandardMaterial({ map: t, ...o });
    };
  }
  const AM = gach('am8804', .8, .8, 2, 2, '#adaeaa', { roughness: .16, color: 0xc4c4c4 }   /* hạ độ sáng cho khớp ảnh catalogue dưới đèn âm trần */);
  const OP = gach('op', .8, .4, 2, 3, '#5f6669', { roughness: .28 }, 0);
  const LX = gach('lux4200', .6, .6, 2, 2, '#6f6f6e', { roughness: .7, envMapIntensity: .4 });

  // ---------- thay vật liệu cảnh có sẵn ----------
  const nga = son('nga'), tran = son('tran');
  const wallHex = new Set([0xf2efe9, 0xc4c1ba]);
  const inSan = o => { for (; o; o = o.parent) if (o === SAN) return true; return false; };
  const wallF2 = lin(0xf2efe8).getHex();
  const kitLower = [];
  scene.updateMatrixWorld(true);
  scene.traverse(o => {
    if (!o.isMesh || !o.material.color || FUR.getObjectById(o.id) || inSan(o)) return;
    const hex = o.material.color.getHex(), p = o.geometry.parameters || {};
    if (wallHex.has(hex) || hex === wallF2 || o.userData.st) o.material = nga;
    else if (o.material === fm.cabStd) kitLower.push(o);
    else if (hex === 0xd6ae4f) o.material = fm.walnut;      // tủ thờ
    else if (hex === 0xfafafa) o.material = tran;
    else if (o.material.map && p.height < .02) {            // các tấm sàn lát (dày 1,2 cm)
      const z = o.position.z, x = o.position.x, lau = o.position.y > 2;
      const uot = (!lau && z > 16.5 && x < 3.2) || (lau && z > 15.9 && x < 2.1);
      o.material = (uot ? LX : AM)(p.width, p.depth);
    }
  });
  const giua2 = (v, a, b) => v > a && v < b;
  const moi = (m, o) => Object.assign(m, o);
  moi(fm.ceilWood, { map: null, color: lin(MAU.tran[1]), roughness: .95 }); fm.ceilWood.needsUpdate = true;
  rugMesh.visible = false;                                                   // bỏ thảm để thấy gạch nền
  for (const o of FUR.children) {
    if (o.material === fm.rugStd) o.visible = false;
    if (o.position.x > 4.09 && giua2(o.position.z, 9.6, 11.3) && giua2(o.position.y, 1.6, 1.7)) o.position.y += .2;   // tranh bếp nằm hẳn trên hàng gạch
    if (o.material === fm.slat && o.position.x > 4 && o.position.z < 5) o.visible = false;      // lam gỗ sau TV (ngoài công trình là gạch ốp)
    if (o.material === fm.slat && o.position.y > 4 && o.position.z < 2) o.material = fm.walnut; // vách hậu bàn thờ
  }

  // ---------- hiện trạng công trình ----------
  const CAO = 1.2, H1 = 3.78, TANG = [0, H1];
  const giua = giua2;
  // bỏ thang chữ U, tường giữa, tủ gầm thang của mô hình cũ
  const bo = [];
  scene.traverse(o => {
    if (!o.isMesh || !o.geometry.parameters || o.geometry.parameters.depth === undefined) return;
    const q = o.position, g = o.geometry.parameters, cu = giua(q.z, 5.98, 8.82) && giua(q.x, .04, 3.25) && q.y < 3.3;
    if (cu && g.depth < 2.8 && g.height > .03 && !FUR.getObjectById(o.id)) bo.push(o);
    if (FUR.getObjectById(o.id) && giua(q.z, 6, 8.8) && giua(q.x, .04, 3.25) && (q.y < 3.7 && g.width < .2)) bo.push(o);   // LED mũi bậc, tranh chiếu nghỉ cũ
  });
  bo.forEach(o => { o.visible = false; });
  // gạch ốp cao 1,2 m quanh chân mọi bức tường, cột
  const tuong = [];
  scene.traverse(o => { const g = o.geometry && o.geometry.parameters; if (o.isMesh && o.visible && o.material === nga && g && g.height > .5) tuong.push(o); });
  for (const o of tuong) for (const y0 of TANG) {
    const g = o.geometry.parameters, a = o.position.y - g.height / 2, b = o.position.y + g.height / 2;
    if (a > y0 + .05 || b < y0 + .3) continue;
    const t = Math.min(b, y0 + CAO) - y0, w = g.width + .016, d = g.depth + .016;
    fb(o.position.x - w / 2, o.position.x + w / 2, y0, y0 + t, o.position.z - d / 2, o.position.z + d / 2, OP(Math.max(w, d), t));
  }
  fb(.05, .06, CAO, H1, 6.0, 8.8, OP(2.8, H1 - CAO)); fb(.05, .066, H1, H1 + .05, 6.0, 8.8, tran);     // vách ô thang ốp kín, nẹp trắng ở cốt lầu
  // thang 3 vế bám 3 cạnh ô thang: 8 + 6 + 8 bậc × 17,2 cm, rộng 0,8 m
  const R = H1 / 22, da = new THREE.MeshStandardMaterial({ color: lin('#55504c'), roughness: .25 }), B = .8, Z1 = 6.05, Z2 = 8.75, X0 = .06;
  const bac = (x1, x2, z1, z2, n) => { fb(x1, x2, n * R - .03, n * R, z1, z2, da); };
  const xam = (A, C, dx, dz) => {      // bản thang nghiêng, mặt dưới sơn trắng ngà
    const L = Math.hypot(A[0] - C[0], A[1] - C[1], A[2] - C[2]), m = new THREE.Mesh(new THREE.BoxGeometry(dx || L, .14, dz || L), nga);
    m.position.set((A[0] + C[0]) / 2, (A[1] + C[1]) / 2, (A[2] + C[2]) / 2);
    if (dz) m.rotation.z = Math.atan2(C[1] - A[1], C[0] - A[0]); else m.rotation.x = -Math.atan2(C[1] - A[1], C[2] - A[2]);
    FUR.add(m);
  };
  const go = (A, C) => {               // tay vịn
    const a = new THREE.Vector3(...A), c = new THREE.Vector3(...C), m = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, a.distanceTo(c), 12), fm.walnut);
    m.position.copy(a).lerp(c, .5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), c.clone().sub(a).normalize()); FUR.add(m);
  };
  const nan = (x, z, y) => cyl(x, z, .009, .009, y, y + .9, fm.dark, 8);
  const T1 = .28, T2 = (Z2 - Z1 - 2 * B) / 5, xs = X0 + B + 7 * T1;      // mép chân vế 1, đầu vế 3
  for (let n = 1; n <= 7; n++) {
    const x2 = xs - (n - 1) * T1; bac(x2 - T1, x2, Z1, Z1 + B, n); fb(x2 - .02, x2, (n - 1) * R, n * R - .03, Z1, Z1 + B, nga); fb(x2 - T1, x2 - .02, n * R - .12, n * R - .03, Z1, Z1 + B, nga);
    nan(x2 - T1 / 2, Z1 + B - .04, n * R);
    const x1 = X0 + B + (n - 1) * T1, m = 14 + n; bac(x1, x1 + T1, Z2 - B, Z2, m); fb(x1, x1 + .02, (m - 1) * R, m * R - .03, Z2 - B, Z2, nga); fb(x1 + .02, x1 + T1, m * R - .12, m * R - .03, Z2 - B, Z2, nga);
    nan(x1 + T1 / 2, Z2 - B + .04, m * R);
  }
  for (let n = 1; n <= 5; n++) {
    const z1 = Z1 + B + (n - 1) * T2, m = 8 + n; bac(X0, X0 + B, z1, z1 + T2, m); fb(X0, X0 + B, (m - 1) * R, m * R - .03, z1, z1 + .02, nga); fb(X0, X0 + B, m * R - .12, m * R - .03, z1 + .02, z1 + T2, nga);
    nan(X0 + B - .04, z1 + T2 / 2, m * R);
  }
  for (const [z, n] of [[Z1, 8], [Z2 - B, 14]]) { bac(X0, X0 + B, z, z + B, n); fb(X0, X0 + B, n * R - .15, n * R - .03, z, z + B, nga); }
  xam([xs, -.09, Z1 + B / 2], [X0 + B, 8 * R - .15, Z1 + B / 2], 0, B);
  xam([X0 + B / 2, 8 * R - .09, Z1 + B], [X0 + B / 2, 14 * R - .17, Z2 - B], B, 0);
  xam([X0 + B, 14 * R - .09, Z2 - B / 2], [xs, H1 - .17, Z2 - B / 2], 0, B);
  go([xs - T1 / 2, R + .9, Z1 + B - .04], [X0 + B - .04, 8 * R + .9, Z1 + B - .04]); go([X0 + B - .04, 8 * R + .9, Z1 + B - .04], [X0 + B - .04, 14 * R + .9, Z2 - B + .04]);
  go([X0 + B - .04, 14 * R + .9, Z2 - B + .04], [xs, H1 + .9, Z2 - B + .04]);
  fb(xs, 3.06, H1 - .12, H1 - .001, Z1, Z2, nga); fb(xs, 3.06, H1 - .001, H1 + .012, Z1, Z2, AM(3.06 - xs, 2.7));      // mép sàn lầu
  for (const a of [[.05, 4.15, 5.94, 6.06], [.05, 4.15, 8.74, 8.86], [3.14, 3.26, 6.06, 8.74]]) fb(a[0], a[1], 0, .012, a[2], a[3], AM(a[1] - a[0], a[3] - a[2]));   // nền liền, hết khe giữa các phòng
  // trần thạch cao: viền thấp 3,27 m, giữa lõm lên 3,42 m, LED hắt ở khe; bỏ trần và đèn cũ của phim tham quan
  for (const o of FUR.children) if ((o.material === fm.ceilWood && o.position.y < 3.5) || (giua(o.position.y, 3.25, 3.275) && o.geometry.parameters.radiusTop < .07)) o.visible = false;
  const V = .6, khay = (z1, z2) => {
    for (const a of [[.05, V, z1, z2], [4.2 - V, 4.15, z1, z2], [V, 4.2 - V, z1, z1 + V - .05], [V, 4.2 - V, z2 - V + .05, z2]]) fb(a[0], a[1], 3.27, 3.33, a[2], a[3], tran);
    fb(.05, 4.15, 3.42, 3.44, z1, z2, tran);
    return [V, 4.2 - V, z1 + V - .05, z2 - V + .05];
  };
  const KHAY = [khay(.05, 5.98), khay(8.82, 12.45)];
  fb(3.06, 4.15, 3.27, 3.3, 5.98, 8.82, tran); fb(.05, 4.15, 3.27, H1, 5.96, 6.0, tran); fb(.05, 4.15, 3.27, H1, 8.8, 8.84, tran); fb(3.06, 3.1, 3.27, H1, 6.0, 8.8, tran);

  // ---------- mảng sơn, gạch ốp dán lên mặt tường ----------
  const mang = (x1, x2, y1, y2, z1, z2, m) => fb(x1, x2, y1, y2, z1, z2, m);
  const thu = son('nga');
  mang(.05, .056, CAO, 3.27, .05, 5.95, thu);                                  // tường sau sofa: đổi màu theo thời gian (phần trên gạch ốp)
  const gx = (x1, x2, y1, y2, z1, z2, F) => mang(x1, x2, y1, y2, z1, z2, F(Math.max(x2 - x1, z2 - z1), y2 - y1));
  mang(.05, .056, CAO, 3.28, 12.55, 16.45, son('be'));                         // đầu giường PN1
  mang(.05, .056, L2 + CAO, L2 + 3.19, 2.05, 5.95, son('reu'));                    // PN2
  mang(.05, .056, L2 + CAO, L2 + 3.19, 8.85, 14.75, son('xanh'));                  // PN3
  const kem = son('kem');                                                    // phòng thờ: 2 tường hông + tường sau bàn thờ
  mang(.05, .056, L2 + CAO, L2 + 3.17, -.55, 1.95, kem); mang(4.144, 4.15, L2 + CAO, L2 + 3.17, -.55, 1.95, kem);
  mang(.05, 3.3, L2 + CAO, L2 + 3.17, 1.944, 1.95, kem); mang(3.3, 4.15, L2 + 2.2, L2 + 3.17, 1.944, 1.95, kem);
  // toilet trệt (x 0,05–3,15; z 16,55–17,95): ốp 2,4 m, chừa cửa sổ và cửa đi
  const c = 2.4;
  gx(.05, .06, 0, c, 16.55, 17.95, LX); gx(.05, 3.15, 0, c, 16.55, 16.56, LX);
  gx(.05, 1.0, 0, c, 17.94, 17.95, LX); gx(2.0, 3.15, 0, c, 17.94, 17.95, LX);
  gx(1.0, 2.0, 0, .9, 17.94, 17.95, LX); gx(1.0, 2.0, 2.3, c, 17.94, 17.95, LX);
  // thiết bị toilet minh hoạ
  fb(.98, 1.38, .0, .4, 17.3, 17.75, fm.white, .09); fb(.98, 1.38, .36, .78, 17.74, 17.93, fm.white, .04); fb(.97, 1.39, .4, .44, 17.27, 17.75, fm.white, .02);
  fb(1.55, 2.2, .78, .9, 16.56, 16.98, fm.white, .04); fb(1.55, 2.2, .45, .78, 16.57, 16.94, fm.oak, .01);
  fb(1.6, 2.15, 1.15, 1.95, 16.56, 16.58, new THREE.MeshStandardMaterial({ color: lin('#cfdadf'), roughness: .05, metalness: .6, envMapIntensity: 1 }), 0);
  fb(1.86, 1.89, .9, 1.06, 16.62, 16.65, fm.steel);
  fb(.84, .85, 0, 2.0, 16.56, 17.3, new THREE.MeshStandardMaterial({ color: 0xdfeff2, transparent: true, opacity: .22, roughness: .05 }));
  fb(.07, .1, .9, 2.1, 17.2, 17.23, fm.steel); fb(.07, .36, 2.08, 2.1, 17.1, 17.33, fm.steel);

  // ---------- đèn: bật đủ cả nhà, ánh sáng trung tính khoảng 4000K, ngoài trời chập tối ----------
  // Mỗi cảnh chỉ tính đèn của phòng đang quay (DEN: đèn âm trần [x, z], DIEM: đèn thả, đèn bàn, đèn gương [x, y, z, độ sáng])
  lights.length && scene.traverse(o => { if (o.isPointLight) o.visible = false; });
  const luoi = (xs, zs) => xs.flatMap(x => zs.map(z => [x, z]));
  const khach = { y: 3.26, moi: 1, den: [...luoi([.34, 3.86], [1, 2.35, 3.7, 5.05]), ...luoi([1.5, 2.7], [2, 4])], diem: [[2, 2.35, 3.1, .3], [.55, .95, 1.22, .22], [1.9, 3.6, 7.3, .5], [2.1, 2.3, -.9, .6]] };
  const DEN = [khach, khach, khach, khach,
    khach,
    { y: 3.26, moi: 1, den: luoi([.8, 2.1, 3.86], [9.6, 10.7, 11.8]), diem: [[2.18, 1.95, 10.45, .35], [.5, 1.45, 10.1, .3], [3.6, 2.6, 7.6, .3]] },
    { y: 3.26, den: luoi([.75, 2.3], [13.5, 14.9, 16.1]), diem: [[.34, .9, 14.18, .3], [1.5, 2.6, 14.8, .25]], moi: 1 },
    { y: 3.26, den: luoi([.5, 1.6, 2.7], [17.25]), diem: [[1.87, 2.0, 16.8, .35], [1.6, 2.5, 17.3, .35]], moi: 1 },
    { y: L2 + 3.17, den: luoi([.75, 2.3], [2.7, 4, 5.3]), diem: [[.34, L2 + .85, 4.02, .3], [1.5, L2 + 2.5, 4, .25]], moi: 1 },
    { y: L2 + 3.17, den: luoi([.75, 2.3], [9.6, 11.2, 12.7, 14.1]), diem: [[.34, L2 + .9, 12.48, .3], [.5, L2 + 1.1, 11.42, .2], [1.5, L2 + 2.5, 11.8, .25]], moi: 1 },
    { y: L2 + 3.17, den: luoi([.85, 2.1, 3.35], [0, 1.3]), diem: [[1.85, L2 + 1.65, 1.45, .25], [2, L2 + 2.4, .5, .25]], moi: 1 },
    khach];
  const vien = new THREE.MeshStandardMaterial({ color: lin('#e8e6e1'), roughness: .5 });
  const sang = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffecd2, emissiveIntensity: 3 });
  for (const d of new Set(DEN)) if (d.moi) for (const [x, z] of d.den) { const y = d.y < 4 && z < 12.5 && KHAY.some(k => giua(x, k[0], k[1]) && giua(z, k[2], k[3])) ? 3.41 : d.y; cyl(x, z, .068, .068, y - .006, y + .01, vien, 24); cyl(x, z, .052, .052, y - .01, y, sang, 24); }
  const SPOT = Array.from({ length: 12 }, () => { const l = new THREE.SpotLight(0xfff3e4, 0, 7, .95, 1, .9); scene.add(l, l.target); return l; });
  const DOT = Array.from({ length: 4 }, () => { const l = new THREE.PointLight(0xffebd2, 0, 6, 1.3); scene.add(l); return l; });
  const batDen = n => {
    const d = DEN[n];
    SPOT.forEach((l, i) => { const q = d.den[i]; l.intensity = q ? DO_SANG * (12 / (d.den.length + 6)) : 0; if (q) { l.position.set(q[0], d.y, q[1]); l.target.position.set(q[0], d.y - 3, q[1]); l.target.updateMatrixWorld(); } });
    DOT.forEach((l, i) => { const q = d.diem[i]; l.intensity = q ? q[3] : 0; if (q) l.position.set(q[0], q[1], q[2]); });
  };
  const DO_SANG = .3;
  // LED hắt khe trần phòng khách, bếp; LED dưới tủ bếp trên; đèn gương toilet
  const gr = document.createElement('canvas'); gr.width = 4; gr.height = 128;
  { const x = gr.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#666'); g.addColorStop(1, '#000'); x.fillStyle = g; x.fillRect(0, 0, 4, 128); }
  const grT = new THREE.CanvasTexture(gr);
  const hat = (x, y1, y2, z1, z2, huong, k = .2) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(z2 - z1, y2 - y1), new THREE.MeshBasicMaterial({ map: grT, color: new THREE.Color(k, k * .84, k * .62), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.position.set(x, (y1 + y2) / 2, (z1 + z2) / 2); m.rotation.y = huong * Math.PI / 2; scene.add(m);
  };
  for (const [x1, x2, z1, z2] of KHAY) {       // LED hắt quanh phần trần lõm
    const c = document.createElement('canvas'), x = c.getContext('2d'), P = 40; c.width = (x2 - x1) * P; c.height = (z2 - z1) * P;
    const d = x.createImageData(c.width, c.height);
    for (let i = 0; i < c.width * c.height; i++) { const u = i % c.width, v = Math.floor(i / c.width), e = Math.min(u, v, c.width - 1 - u, c.height - 1 - v) / P; d.data.fill(255 * Math.exp(-e / .28), i * 4, i * 4 + 3); d.data[i * 4 + 3] = 255; }
    x.putImageData(d, 0, 0);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x2 - x1, z2 - z1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), color: new THREE.Color(.42, .33, .21), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.rotation.x = Math.PI / 2; m.position.set((x1 + x2) / 2, 3.416, (z1 + z2) / 2); scene.add(m);
    for (const a of [[x1, x1 + .012, z1, z2], [x2 - .012, x2, z1, z2], [x1, x2, z1, z1 + .012], [x1, x2, z2 - .012, z2]]) fb(a[0], a[1], 3.33, 3.345, a[2], a[3], fm.glowSoft);
  }
  for (const x of [.6, 3.6]) fb(x - .05, x + .05, 2.1, 2.35, -.13, -.06, sang, .02);   // đèn vách sân trước
  fb(1.58, 2.17, 1.97, 1.99, 16.56, 16.6, sang);
  kitLower.forEach(m => m.material = son('be'));       // tủ bếp dưới be xám cho tách khỏi tường
  scene.background = new THREE.Color('#4b5f78').convertSRGBToLinear();
  scene.traverse(o => {
    if (o.isHemisphereLight) { o.intensity = .52; o.color.set(0xffffff); o.groundColor.set(0xe9e6e0); }
    if (o.isMesh && o.material.isMeshStandardMaterial) o.material.envMapIntensity = o.material.metalness > .3 ? .8 : .22;
  });
  sun.intensity = .12;
  renderer.toneMapping = THREE.NoToneMapping;
  const EXP = 1.0;
  composer.passes.forEach(p => { if (p.strength !== undefined) { p.strength = .3; p.threshold = 1.25; } });
  composer.addPass(new THREE.ShaderPass({
    uniforms: { tDiffuse: { value: null }, e: { value: EXP } },
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float e; varying vec2 v;
      void main(){ vec3 c = texture2D(tDiffuse, v).rgb * e;
        float m = max(c.r, max(c.g, c.b)), k = .8;                       // nén phần quá sáng theo kênh lớn nhất để giữ đúng sắc màu
        if (m > k) c *= (k + (1. - k) * (1. - exp(-(m - k) / (1. - k)))) / m;
        gl_FragColor = vec4(mix(1.055 * pow(c, vec3(1. / 2.4)) - .055, 12.92 * c, step(c, vec3(.0031308))), 1.); }`,
  }));

  // ---------- chữ ----------
  document.querySelectorAll('#frame > div').forEach(d => d.style.setProperty('display', 'none', 'important'));
  const st = document.createElement('style');
  st.textContent = `
  #ms { position:absolute; inset:0; z-index:40; font-family:Barlow,sans-serif; color:#2b2f33; pointer-events:none }
  #ms .the { position:absolute; left:2.6%; bottom:4.5%; background:rgba(255,253,249,.94); border-radius:1vw; padding:1.15vw 1.6vw 1.2vw; box-shadow:0 .4vw 1.6vw rgba(40,35,28,.22) }
  #ms h2 { margin:0; font:700 2.9vw/1.1 Barlow,sans-serif; } #ms p { margin:.35vw 0 0; font:500 1.85vw/1.25 Barlow,sans-serif; color:#4d5359 }
  #ms .o { display:flex; gap:1.6vw; margin-top:.9vw } #ms .o div { display:flex; align-items:center; gap:.7vw; font:600 1.65vw/1.15 Barlow,sans-serif }
  #ms i { display:block; flex:none; width:4.4vw; height:3.3vw; border-radius:.45vw; border:1px solid #aaa59b; background-size:cover }
  #ms small { display:block; font:500 1.45vw/1.15 Barlow,sans-serif; color:#6a7076 }
  #ms .day { position:absolute; left:2.6%; right:2.6%; bottom:4%; display:grid; grid-template-columns:repeat(5,1fr); gap:.9vw }
  #ms .day div { background:rgba(255,253,249,.94); border-radius:.8vw; padding:.6vw; font:600 1.6vw/1.2 Barlow,sans-serif; text-align:center; border:.28vw solid transparent }
  #ms .day i { width:auto; height:3.6vw; margin-bottom:.4vw } #ms .day .on { border-color:#8b5e3c }
  #ms .ten { position:absolute; left:2.6%; top:4.5%; background:rgba(255,253,249,.94); border-radius:1vw; padding:1vw 1.6vw }
  #ms .ket { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:78%; background:rgba(255,253,249,.97); border-radius:1.2vw; padding:2vw 2.6vw }
  #ms .ket .l { display:grid; grid-template-columns:1fr 1fr; gap:1.15vw 2.4vw; margin-top:1.5vw } #ms .ket .l div { display:flex; gap:1vw; align-items:center; font:600 1.95vw/1.15 Barlow,sans-serif }
  #ms .ket i { width:6vw; height:4.2vw } #ms .ket small { font-size:1.65vw; margin-top:.2vw } #ms .ket p { margin-top:1.5vw }
  #ms .man { position:absolute; inset:0; background:#f6f2ea }`;
  document.head.append(st);
  const root = document.createElement('div'); root.id = 'ms'; document.getElementById('frame').append(root);
  const nen = k => MAU[k] ? `background:${MAU[k][1]}` : `background-image:url(${GACH[k]})`;
  const o = k => { const [a, b] = MAU[k] || TEN_GACH[k]; return `<div><i style="${nen(k)}"></i><span>${a}<small>${b}</small></span></div>`; };
  const KET = [['nga', 'Tường trên gạch, cả nhà'], ['tran', 'Trần'], ['be', 'Tường sofa, đầu giường PN1'], ['reu', 'Đầu giường PN2'], ['xanh', 'Đầu giường PN3'], ['kem', 'Phòng thờ']];
  let cu = '', phong = -1;
  const html = (key, h) => { if (key !== cu) { cu = key; root.innerHTML = h + '<div class="man"></div>'; } };

  const ss = x => x * x * (3 - 2 * x), c01 = x => Math.min(1, Math.max(0, x));
  const mix = (a, b, u) => b ? a.map((v, i) => v + (b[i] - v) * u) : a;
  window.seek = t => {
    t = Math.min(DUR - 1e-4, Math.max(0, t));
    const n = CANH.findIndex(s => t < s[1]), [a, b, p1, p2, q1, q2, fov, ten, phu, mau] = CANH[n];
    const u = (t - a) / (b - a), e = u + (ss(u) - u) * .6;
    if (n !== phong) batDen(phong = n);
    camera.position.set(...mix(p1, p2, e)); camera.up.set(0, 1, 0); camera.fov = fov; camera.updateProjectionMatrix();
    camera.lookAt(...mix(q1, q2, e));
    const ket = n === CANH.length - 1, so = n === 2;
    let i = 0;
    if (so) {
      i = Math.min(TUONG.length - 1, Math.floor((t - a) / BUOC));
      const v = ss(c01((t - a - i * BUOC) / .5));
      thu.color.copy(lin(MAU[TUONG[Math.max(0, i - 1)][0]][1])).lerp(lin(MAU[TUONG[i][0]][1]), v);
      html('so' + i, `<div class="ten"><h2>Tường sau sofa: ${MAU[TUONG[i][0]][0].toLowerCase()}</h2><p>${TUONG[i][1]}</p></div>
        <div class="day">${TUONG.map(([k], j) => `<div class="${j === i ? 'on' : ''}"><i style="${nen(k)}"></i>${MAU[k][0]}</div>`).join('')}</div>`);
    } else {
      thu.color.copy(lin(MAU[ket ? 'be' : 'nga'][1]));
      html('c' + n, ket ? `<div class="ket"><h2>Gợi ý sơn, hợp gạch đã lát</h2><div class="l">${KET.map(([k, v]) => `<div><i style="${nen(k)}"></i><span>${MAU[k][0]} ${MAU[k][1].slice(1)}<small>${v}</small></span></div>`).join('')}</div>
        <p>Màu trên màn hình chỉ để hình dung. Nên sơn thử 1 m² cạnh gạch thật rồi chốt.</p></div>`
        : `<div class="the"><h2>${ten}</h2><p>${phu}</p><div class="o">${mau.map(o).join('')}</div></div>`);
    }
    const d = .3, op = Math.max(n ? 1 - c01((t - a) / d) : 0, n < CANH.length - 1 ? 1 - c01((b - t) / d) : 0);
    root.querySelector('.man').style.opacity = op.toFixed(3);
    const k = root.querySelector('.ket'); if (k) k.style.opacity = ss(c01((t - a - .9) / .6)).toFixed(3);
    composer.render();
  };
  await document.fonts.ready; await document.fonts.load('600 20px Barlow', 'ắ'); await document.fonts.load('700 20px Barlow', 'ắ');
  window.seek(0); window.ready = true;
  if (IS_RENDER) return;
  let t0 = performance.now();
  (function loop(now) { window.seek(Math.max(0, now - t0) / 1000 % DUR); requestAnimationFrame(loop); })(t0);
};
