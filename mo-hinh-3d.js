/* Mô hình 3D nhà phố 4,2 × 18 m (KT-03) dùng chung cho 3d.html (xem từ ngoài) và di-bo.html (đi bộ trong nhà).
   nha3D() dựng toàn bộ cảnh và trả về các nhóm cùng danh sách khối hộp (boxes) theo toạ độ bản vẽ. */
// Phương án lồng sắt kín trùm sân trước (xem long-sat.html, 3d.html?san=1&long=1). Cao độ ±0 = nền trệt.
// zTruoc: cao độ mái ở vách trước; tonTu: từ X này vào tới ban công lợp tôn cách nhiệt PU (góc râm cho thú cưng); kiểu "doc" mái dốc lên sát đáy ban công, "phang" mái phẳng + vách lưới đứng lên ban công
const LONG_PA = [
  { id: "1", ten: "Mái dốc: tôn PU sát nhà, tấm lấy sáng phía ngoài", ngan: "mái dốc tôn + lấy sáng", kieu: "doc", zTruoc: 2.7, tonTu: -2.35 },
  { id: "2", ten: "Mái lưới phẳng, góc tôn PU sát nhà, chông chống trèo", ngan: "mái lưới + góc tôn", kieu: "phang", zTruoc: 2.7, tonTu: -2.35 },
];
// opt.cuaSo: '' (Final 1) cửa sổ PN2, PN3 kính trong bệ 0,9 m nhìn vào ô thang;
//   'hanhlang': bỏ cả 2 cửa sổ ô thang, thay bằng dải kính mờ cao 1,8–2,4 m trên vách hành lang lầu (như PN1), xem nang.html?cuaso=hanhlang;
//   'kethop': PN2 giữ cửa sổ ô thang nhưng rộng 1,8 m (Y 2,1–3,9, tránh máy lạnh ML2 ở Y 1,15–1,95 đáy 2,3 m), kính mờ bệ 1,5 m; PN3 tường đặc phía ô thang + dải kính hành lang (cua-so.html)
function nha3D(opt = {}) {
  // Số liệu lấy từ bản vẽ KT-03 (mat-bang.html). Toạ độ bản vẽ: X dọc nhà (0 = mặt tiền), Y bề ngang.
  // Thế giới 3D: x = 4,2 − Y (đứng ở cửa nhìn vào: hành lang bên trái, thang bên phải), y = cao độ (nền trệt = 0), z = X.
  const WX = Y => 4.2 - Y;
  const T = 0.1, h = T / 2, SLAB = 0.12, H1 = 3.78, H2 = 3.6, ROAD = -0.32;
  const N1 = 11, N2 = 11, R = H1 / (N1 + N2), TR = 0.21, LAND = 0.9;
  const TOP = { d: 2.2, D: 2.6, w: 2.3, h: 2.4, k: 2.4 }, SILL = 0.9, BE = { w: SILL, h: 1.8, k: 1.5 }, PA = opt.cuaSo || '';   // giả định: cửa đi 2,2 m, cửa chính 2,6 m, cửa sổ 0,9–2,3 m

  const scene = new THREE.Scene();
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, ...o });
  const mat = {
    wall: M(0xf2efe9), slab: M(0xc4c1ba), plinth: M(0xa8a49c), tile: M(0xe6dccb), room: M(0xd9bd94),
    corr: M(0xbfe3c3), wet: M(0xcadcec), balc: M(0xd5dade), dry: M(0xd3cfc1), stair: M(0xc29a6c),
    wood: M(0x8d6240), bed: M(0xfbfbfb), pillow: M(0xd7e1ea), counter: M(0xaebfcd), altar: M(0xd6ae4f),
    road: M(0x55595e), walk: M(0xb9b6b0), ground: M(0x9db097), rail: M(0x34404a),
    glass: M(0x9fd3ff, { transparent: true, opacity: .35, depthWrite: false, roughness: .1 }), ceil: M(0xfafafa),
    frost: M(0xe8f1f6, { transparent: true, opacity: .8, roughness: .4 }),
    poly: M(0xdcefff, { transparent: true, opacity: .45, depthWrite: false, roughness: .2, side: THREE.DoubleSide }),
  };
  const base = new THREE.Group(), G = new THREE.Group(), U = new THREE.Group(), RF = new THREE.Group(), CEIL = new THREE.Group();
  scene.add(base, G, U, RF, CEIL);
  const boxes = [];

  function box(X1, X2, Y1, Y2, z1, z2, m, g) {
    const a = Math.min(X1, X2), b = Math.max(X1, X2), c = Math.min(Y1, Y2), d = Math.max(Y1, Y2);
    if (b - a < 1e-4 || d - c < 1e-4 || z2 - z1 < 1e-4) return null;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(d - c, z2 - z1, b - a), m);
    mesh.position.set(WX((c + d) / 2), (z1 + z2) / 2, (a + b) / 2);
    mesh.castShadow = mesh.receiveShadow = m !== mat.glass && m !== mat.poly;
    g.add(mesh);
    boxes.push({ X1: a, X2: b, Y1: c, Y2: d, z1, z2, g });
    return mesh;
  }

  // Tường thẳng theo trục; gaps = [từ, đến, loại] với loại d/D = cửa đi, w = cửa sổ
  function wall(g, z0, H, x1, y1, x2, y2, gaps = [], side = false) {
    const alongY = x1 === x2, made = [];
    const seg = (a, b, z1, z2, m = mat.wall) => made.push(alongY
      ? box(x1 - h, x1 + h, a, b, z0 + z1, z0 + z2, m, g)
      : box(a, b, y1 - h, y1 + h, z0 + z1, z0 + z2, m, g));
    let s = (alongY ? y1 : x1) - h;
    const e = (alongY ? y2 : x2) + h;
    for (const [a, b, t] of [...gaps, [e, e, null]]) {
      if (a > s) seg(s, a, 0, H);
      if (t) {
        seg(a, b, TOP[t], H);
        if (BE[t]) { seg(a, b, 0, BE[t]); seg(a, b, BE[t], TOP[t], t === 'w' ? mat.glass : mat.frost); }   // w cửa sổ kính trong; h, k kính mờ bệ cao
      }
      s = b;
    }
    if (side) made.forEach(m => m && (m.userData.side = true));
  }

  // Cánh cửa mở 90°: bản lề H, mép đóng E, hướng mở (ox, oy)
  function leaf(g, z0, hx, hy, ex, ey, ox, oy, t = 'd') {
    const w = Math.hypot(ex - hx, ey - hy);
    if (ox) box(hx, hx + ox * w, hy - .02, hy + .02, z0, z0 + TOP[t], mat.wood, g);
    else box(hx - .02, hx + .02, hy, hy + oy * w, z0, z0 + TOP[t], mat.wood, g);
  }

  function rail(g, X1, X2, Y1, Y2, z0, hgt = 1.0) {
    box(X1, X2, Y1, Y2, z0, z0 + hgt, mat.glass, g);
    const thin = Math.abs(X2 - X1) < Math.abs(Y2 - Y1);
    thin ? box(X1 - .02, X2 + .02, Y1, Y2, z0 + hgt, z0 + hgt + .05, mat.rail, g)
         : box(X1, X2, Y1 - .02, Y2 + .02, z0 + hgt, z0 + hgt + .05, mat.rail, g);
  }

  function bed(g, z0, X1, X2, Y1, Y2) {        // đầu giường ở phía Y2
    box(X1, X2, Y1, Y2, z0, z0 + .45, mat.bed, g);
    box(X1, X2, Y2 - .06, Y2, z0, z0 + .95, mat.wood, g);
    const m = (X1 + X2) / 2;
    box(X1 + .1, m - .05, Y2 - .45, Y2 - .1, z0 + .45, z0 + .55, mat.pillow, g);
    box(m + .05, X2 - .1, Y2 - .45, Y2 - .1, z0 + .45, z0 + .55, mat.pillow, g);
  }

  // Nhãn phòng luôn nổi trên cùng (không bị tường che); chỉ hiện nhãn của tầng đang mở
  const LG = new THREE.Group(), LU = new THREE.Group();
  scene.add(LG, LU);
  function label(g, X, Y, z, name, sub) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 168;
    const x = c.getContext('2d');
    x.fillStyle = 'rgba(255,255,255,.9)';
    x.beginPath(); x.roundRect ? x.roundRect(8, 8, 496, 152, 18) : x.rect(8, 8, 496, 152); x.fill();
    x.textAlign = 'center'; x.fillStyle = '#17212b'; x.font = '700 58px system-ui, sans-serif'; x.fillText(name, 256, 78);
    x.fillStyle = '#4b5862'; x.font = '500 42px system-ui, sans-serif'; x.fillText(sub, 256, 134);
    const tex = new THREE.CanvasTexture(c); tex.encoding = THREE.sRGBEncoding;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
    s.scale.set(2.2, .72, 1); s.position.set(WX(Y), z, X); s.renderOrder = 10;
    g.add(s);
  }

  // Sàn gạch từng phòng (màu theo công năng), đặt trên mặt sàn z0
  function floors(g, z0, list) {
    for (const [X1, X2, Y1, Y2, m] of list) box(X1 + h, X2 - h, Y1 + h, Y2 - h, z0, z0 + .012, m, g);
  }

  // ---------- nền, đường, tam cấp ----------
  box(-14, 30, -12, 16, ROAD - .1, ROAD, mat.ground, base);
  const roadNow = box(-9, -2, -12, 16, ROAD, ROAD + .01, mat.road, base);
  const walkNow = box(-2, 0, -12, 16, ROAD, ROAD + .02, mat.walk, base);
  box(-0.3, 18, 0, 4.2, ROAD, 0, mat.plinth, base);                // khối nền cao 0,32 m (gồm bậc 2 tam cấp ngoài ranh)
  const step1 = box(-0.6, -0.3, 0, 4.2, ROAD, ROAD + 0.16, mat.plinth, base);    // bậc tam cấp 1, ngoài ranh đất

  // ---------- tầng trệt ----------
  const HG = H1 - SLAB;
  floors(G, 0, [
    [-0.3, 0, 0, 4.2, mat.tile], [0, 6, 0, 4.2, mat.tile], [6, 8.8, 0, 1, mat.corr], [6, 8.8, 1, 4.2, mat.tile],
    [8.8, 12.5, 0, 4.2, mat.tile], [12.5, 16.5, 1, 4.2, mat.room], [16.5, 18, 1, 4.2, mat.wet], [12.5, 18, 0, 1, mat.corr],
  ]);
  wall(G, 0, HG, 0, 0, 18, 0, [], true); wall(G, 0, HG, 0, 4.2, 18, 4.2, [], true);
  wall(G, 0, HG, 0, 0, 0, 4.2, [[0.9, 3.3, 'D']]); wall(G, 0, HG, 18, 0, 18, 4.2, [[2.2, 3.2, 'w']]);
  wall(G, 0, HG, 12.5, 1, 12.5, 4.2); wall(G, 0, HG, 16.5, 1, 16.5, 4.2);
  wall(G, 0, HG, 12.5, 1, 18, 1, [[12.65, 13.55, 'd'], [16.65, 17.45, 'd']]);
  // cửa chính 4 cánh × 0,6 m mở ra ngoài (khảo sát lần 2), cánh nằm gọn trên tam cấp
  leaf(G, 0, 0, 0.9, 0, 1.5, -1, 0, 'D'); leaf(G, 0, 0, 1.5, 0, 2.1, -1, 0, 'D');
  leaf(G, 0, 0, 2.7, 0, 2.1, -1, 0, 'D'); leaf(G, 0, 0, 3.3, 0, 2.7, -1, 0, 'D');
  leaf(G, 0, 12.65, 1, 13.55, 1, 0, 1);
  box(15.75, 16.65, 1 - h - .07, 1 - h - .02, 0, TOP.d, mat.wood, G);   // cửa lùa NVS 0,8 m, cánh đang mở, nằm phía hành lang
  box(7.45, 8.75, 1.1, 1.15, 0, 2.4, mat.wood, G);                       // mặt tủ gầm thang (2 cánh lùa) dưới vế 2
  box(9.0, 12.45, 3.55, 4.15, 0, .85, mat.counter, G); box(11.85, 12.45, 2.0, 3.55, 0, .85, mat.counter, G);   // bệ bếp chữ L
  bed(G, 0, 14.5, 16.3, 1.95, 4.15);   // giường cũ 1,8 × 2,2 m
  box(13.65, 16.45, 1 - h - .01, 1 + h + .01, 1.85, 2.45, mat.frost, G); box(12.65, 13.55, 1 - h - .01, 1 + h + .01, 2.25, 2.65, mat.frost, G);   // ô kính mờ cao PN1

  // Cầu thang U: vế 1 (x 6,05–7,35) đi lên theo +Y, chiếu nghỉ phía y = 4,2, vế 2 (x 7,45–8,75) quay về
  const yL = 4.15 - LAND, y1 = yL - (N1 - 1) * TR;
  for (let i = 0; i < N1 - 1; i++) box(6.05, 7.35, y1 + i * TR, y1 + (i + 1) * TR, 0, (i + 1) * R, mat.stair, G);
  box(6.05, 8.75, yL, 4.15, 0, N1 * R, mat.stair, G);
  for (let i = 0; i < N2 - 1; i++) box(7.45, 8.75, yL - (i + 1) * TR, yL - i * TR, 0, (N1 + i + 1) * R, mat.stair, G);
  box(7.35, 7.45, y1, yL, 0, N1 * R + 1.0, mat.wall, G);           // tường giữa 2 vế
  // tủ gầm vế 1 mở ra phòng khách: cánh gỗ ở mặt x = 6,05 theo bụng thang (chừa 15 cm bản thang), từ chỗ cao ≥ 0,55 m tới hết chiếu nghỉ
  for (let i = 0; i < N1 - 1; i++) if (i * R - .15 >= .55) box(6.0, 6.05, y1 + i * TR, y1 + (i + 1) * TR, 0, i * R - .15, mat.wood, G);
  box(6.0, 6.05, yL, 4.15, 0, N1 * R - .15, mat.wood, G);
  // vách gỗ kín phía bếp cho tủ gầm vế 2 (đã bỏ tường trục 8,8), mặt trong làm kệ
  for (let i = 0; i < N2 - 1; i++) box(8.75, 8.8, yL - (i + 1) * TR, yL - i * TR, 0, (N1 + i) * R - .15, mat.wood, G);
  box(8.75, 8.8, yL, 4.15, 0, N1 * R - .15, mat.wood, G);

  label(LG, 3.0, 2.1, 1.6, 'PHÒNG KHÁCH', '6,0 × 4,2 · 25,20 m²');
  label(LG, 10.3, 1.9, 1.6, 'BẾP', '3,7 × 4,2 · 15,54 m²');
  label(LG, 13.4, 2.4, 1.6, 'PHÒNG NGỦ 1', '4,0 × 3,2 · 12,80 m²');
  label(LG, 17.25, 2.6, 1.6, 'NVS', '1,5 × 3,2 · 4,80 m²');
  label(LG, 7.4, 0.5, 2.4, 'CẦU THANG', '22 bậc × 17,2 cm');

  // ---------- tầng lầu (Final 1): phòng thờ lấn ra ban công 0,6 m, mặt tiền lầu ở X = −0,6, ban công còn 0,6 m;
  // phía sau chia dọc: khu phơi Y 0–2,1 lợp tấm lấy sáng; Y 2,1–4,2 là kho (X 14,8–15,9) và nhà tắm 2,1 × 2,1 m ----------
  const HU = H2 - SLAB, XF = -0.6;
  box(-1.2, 6.05, 0, 4.2, H1 - SLAB, H1, mat.slab, U);             // sàn lầu (chừa ô thang)
  box(8.75, 18, 0, 4.2, H1 - SLAB, H1, mat.slab, U);
  box(6.05, 8.75, 0, y1, H1 - SLAB, H1, mat.slab, U);
  floors(U, H1, [
    [-1.2, XF, 0, 4.2, mat.balc], [XF, 2, 0, 4.2, mat.tile], [2, 6, 1, 4.2, mat.room], [8.8, 14.8, 1, 4.2, mat.room],
    [2, 14.8, 0, 1, mat.corr], [14.8, 18, 0, 2.1, mat.dry], [14.8, 15.9, 2.1, 4.2, mat.tile], [15.9, 18, 2.1, 4.2, mat.wet],
  ]);
  wall(U, H1, HU, XF, 0, 18, 0, [], true); wall(U, H1, HU, XF, 4.2, 18, 4.2, [], true);
  wall(U, H1, HU, XF, 0, XF, 4.2, [[0.15, 0.95, 'd'], [2.3, 3.7, 'w']]); wall(U, H1, HU, 18, 0, 18, 4.2, [[2.8, 3.7, 'w']]);
  wall(U, H1, HU, 2, 0, 2, 4.2, [[0.1, 0.9, 'd']]);
  wall(U, H1, HU, 6, 1, 6, 4.2, { '': [[1.2, 2.4, 'w']], hanhlang: [], kethop: [[2.1, 3.9, 'k']] }[PA]); wall(U, H1, HU, 8.8, 1, 8.8, 4.2, PA ? [] : [[2.7, 3.9, 'w']]);   // cửa sổ vào lõi thang so le
  wall(U, H1, HU, 14.8, 0, 14.8, 4.2, [[0.1, 0.9, 'd'], [1.1, 1.95, 'w']]);
  wall(U, H1, HU, 14.8, 2.1, 18, 2.1, [[15.0, 15.75, 'd'], [16.05, 16.75, 'd']]); wall(U, H1, HU, 15.9, 2.1, 15.9, 4.2);
  wall(U, H1, HU, 2, 1, 6, 1, [[2.15, 3.05, 'd'], ...PA === 'hanhlang' ? [[3.25, 5.6, 'h']] : []]); wall(U, H1, HU, 8.8, 1, 14.8, 1, [[8.95, 9.85, 'd'], ...PA ? [[10.05, 14.6, 'h']] : []]);   // dải PN2 dừng ở 5,6 để cánh lật không đụng máy lạnh ML2 (x 5,73–5,95, y 1,15–1,95)
  leaf(U, H1, XF, 0.15, XF, 0.95, 1, 0);                             // cửa ra ban công 1 cánh, mở vào
  leaf(U, H1, 2, 0.1, 2, 0.9, -1, 0); leaf(U, H1, 2.15, 1, 3.05, 1, 0, 1); leaf(U, H1, 8.95, 1, 9.85, 1, 0, 1);
  leaf(U, H1, 14.8, 0.1, 14.8, 0.9, 1, 0); leaf(U, H1, 15.0, 2.1, 15.75, 2.1, 0, 1); leaf(U, H1, 16.05, 2.1, 16.75, 2.1, 0, 1);
  rail(U, -1.2, -1.16, 0, 4.2, H1, 1.1); rail(U, -1.2, XF, 0, .04, H1, 1.1); rail(U, -1.2, XF, 4.16, 4.2, H1, 1.1);   // lan can ban công
  box(16.35, 16.85, 3.6, 4.15, H1, H1 + .42, mat.bed, U); box(15.95, 16.4, 2.95, 3.45, H1 + .75, H1 + .85, mat.bed, U);   // bồn cầu, lavabo
  box(14.85, 15.85, 3.75, 4.15, H1, H1 + 1.8, mat.wood, U);                               // kệ kho
  box(17.25, 17.9, 0.05, 0.7, H1, H1 + .85, mat.bed, U);                                  // máy giặt
  rail(U, 6.05, 7.45, y1 - .04, y1, H1, .9);                        // lan can ô thang
  box(1.55, 1.95, 1.5, 3.2, H1, H1 + .9, mat.altar, U);
  bed(U, H1, 4.3, 5.7, 2.15, 4.15); bed(U, H1, 12.8, 14.4, 1.95, 4.15);   // giường cũ PN2 1,4 × 2,0; PN3 1,6 × 2,2

  label(LU, -0.9, 2.1, H1 + 1.4, 'BAN CÔNG', '0,6 × 4,2 · 2,52 m²');
  label(LU, 0.6, 2.4, H1 + 1.6, 'PHÒNG THỜ', '2,6 × 4,2 · 10,92 m²');
  label(LU, 3.3, 2.6, H1 + 1.6, 'PHÒNG NGỦ 2', '4,0 × 3,2 · 12,80 m²');
  label(LU, 10.9, 2.6, H1 + 1.6, 'PHÒNG NGỦ 3', '6,0 × 3,2 · 19,20 m²');
  label(LU, 16.6, 1.05, H1 + 1.6, 'KHU PHƠI', '3,2 × 2,1 · mái lấy sáng');
  label(LU, 17.2, 3.15, H1 + 2.2, 'NHÀ TẮM', '2,1 × 2,1 · 4,41 m²');
  label(LU, 15.35, 3.0, H1 + 1.6, 'KHO', '1,1 × 2,1 · 2,31 m²');

  // ---------- mái tôn cách nhiệt (khảo sát): dốc từ mặt tiền ra sau, giếng trời trên thang lợp tấm lấy sáng kín,
  // khu phơi lợp tấm lấy sáng hở 0,3 m trên đỉnh tường, ô sàn bê tông trên nhà tắm đặt bồn nước và máy nước nóng NLMT ----------
  const ZR = H1 + H2, RF_HI = ZR + 0.8, RF_LO = ZR + 0.25, RF_END = 14.8;
  const roofZ = X => RF_HI + (RF_LO - RF_HI) * X / RF_END;
  // tấm tôn nghiêng: hộp mỏng xoay quanh trục ngang; không đưa vào danh sách vật cản
  function sheet(X1, X2, lift, m) {
    const z = (roofZ(X1) + roofZ(X2)) / 2 + lift, ang = Math.atan2(RF_HI - RF_LO, RF_END);
    const mesh = box(X1, X2, -0.15, 4.35, z - .015, z + .015, m, RF); boxes.pop();
    mesh.rotation.x = ang; mesh.scale.z = 1 / Math.cos(ang);
  }
  // mảng tường hồi phía trên đỉnh tường hông, theo độ dốc mái
  function gable(Y) {
    const x = WX(Y), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([x, ZR, XF, x, ZR, RF_END, x, RF_LO, RF_END, x, ZR, XF, x, RF_LO, RF_END, x, roofZ(XF), XF], 3));
    g.computeVertexNormals();
    RF.add(new THREE.Mesh(g, mat.wallDS));
  }
  mat.roof = M(0x7f8f9a, { roughness: .6, metalness: .2 }); mat.wallDS = M(0xf2efe9, { side: THREE.DoubleSide });
  mat.tank = M(0xd9dde0, { metalness: .3, roughness: .5 }); mat.solar = M(0x1f3550, { roughness: .3 });
  sheet(XF, 6, 0, mat.roof); sheet(8.8, RF_END, 0, mat.roof); sheet(6, 8.8, 0, mat.poly);
  gable(0); gable(4.2);
  box(XF - 0.05, XF + 0.05, 0, 4.2, ZR - SLAB, roofZ(XF) + 0.15, mat.wall, RF);   // tường chắn mái mặt tiền
  box(14.8, 18, 2.1, 4.2, ZR - SLAB, ZR, mat.slab, RF);                            // ô sàn đặt bồn trên nhà tắm
  box(14.8, 18.05, -0.05, 2.1, ZR + .3, ZR + .34, mat.poly, RF);                     // mái tấm lấy sáng che hết khu phơi
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, 1.25, 24), mat.tank);
  tank.position.set(WX(3.4), ZR + .65, 17.35); RF.add(tank);
  box(15.0, 16.4, 2.3, 4.0, ZR + .5, ZR + .56, mat.solar, RF).rotation.x = -.35; boxes.pop();

  // trần thạch cao (chỉ hiện khi đi bộ trong nhà): trệt cao 3,3 m, lầu cao 3,2 m; chừa ô thang làm giếng trời
  for (const [X1, X2, Y1, Y2] of [[0, 6, 0, 4.2], [6, 8.8, 0, 1], [8.8, 18, 0, 4.2]]) box(X1, X2, Y1, Y2, 3.3, 3.32, mat.ceil, CEIL);
  for (const [X1, X2, Y1, Y2] of [[XF, 6, 0, 4.2], [6, 8.8, 0, 1], [8.8, 14.8, 0, 4.2], [14.8, 18, 2.1, 4.2]]) box(X1, X2, Y1, Y2, H1 + 3.2, H1 + 3.22, mat.ceil, CEIL);

  // ---------- cột, dầm, máy lạnh (theo cot-dien.html: AX, columns(), AC) ----------
  // Cột 200 × 200 trong tường hông tại 5 trục; dầm treo dưới sàn lầu; mái tôn thì dầm mái là giằng đỉnh tường 200 × 200.
  // Nở 5 mm để không trùng mặt tường. Đánh dấu userData.st để 3d.html bật/tắt.
  mat.col = M(0xb8643c); mat.ml = M(0xfafcfd, { roughness: .5 }); mat.dn = M(0xb7bdc2, { roughness: .6 });
  const AX = [0, 6, 8.8, 12.5, 18], SIDES = [[-0.05, 0.15], [4.05, 4.25]];
  const cx = a => a === 0 ? [-0.05, 0.15] : a === 18 ? [17.85, 18.05] : [a - 0.1, a + 0.1];
  const sbox = (X1, X2, Y1, Y2, z1, z2, g) => {
    const m = box(X1 - .005, X2 + .005, Y1 - .005, Y2 + .005, z1, z2, mat.col, g); m.userData.st = true; };
  for (const a of AX) for (const [y1, y2] of SIDES) {
    const [p, q] = cx(a);
    sbox(p, q, y1, y2, ROAD, H1 - SLAB, G); sbox(p, q, y1, y2, H1 - SLAB, ZR, U);
  }
  // dầm theo X (dọc nhà) và theo Y (ngang); d = chiều cao dầm tính cả sàn, zt = mặt trên dầm
  const bX = (X1, X2, Y, d, zt, g) => sbox(X1, X2, Y - .1, Y + .1, zt - d, zt, g);
  const bY = (X, Y1, Y2, d, zt, g) => sbox(X - .1, X + .1, Y1, Y2, zt - d, zt, g);
  const ZF = H1 - SLAB, F = d => d - SLAB;                          // dầm sàn lầu: phần thò dưới sàn
  for (const Y of [0.05, 4.15]) {
    bX(-1.2, 0, Y, F(.35), ZF, G);                                   // ponytail: công-xôn vẽ đều 350, thực tế vuốt còn 200 ở mép
    [[0, 6, .45], [6, 8.8, .3], [8.8, 12.5, .3], [12.5, 18.05, .45]].forEach(([a, b, d]) => bX(a, b, Y, F(d), ZF, G));
    bX(XF, 18.05, Y, .2, ZR, U);                                     // giằng đỉnh tường hông
  }
  for (const a of AX) { const [p, q] = cx(a); sbox(p, q, .15, 4.05, ZF - F(.3), ZF, G); sbox(p, q, .15, 4.05, ZR - .2, ZR, U); }
  bY(-1.15, .15, 4.05, .08, ZF, G);                                  // dầm bo mép ban công
  for (const X of [XF, 2, 14.8]) bY(X, .15, 4.05, F(.3), ZF, G);     // dầm phụ dưới tường lầu
  bX(14.8, 18, 2.1, F(.3), ZF, G); bY(15.9, 2.1, 4.05, F(.3), ZF, G); bX(2, 6, 1, F(.3), ZF, G); bX(8.8, 14.8, 1, F(.3), ZF, G);
  bX(6, 8.8, 1, .2, ZR, U); bY(XF, .15, 4.05, .2, ZR, U); bY(14.8, .15, 4.05, .2, ZR, U); bX(14.8, 18, 2.1, .2, ZR, U);   // giằng mái

  // dàn lạnh ML (đáy cao 2,3 m), dàn nóng DN ở khu phơi
  box(14.95, 15.85, 3.93, 4.15, 2.3, 2.6, mat.ml, G);                // ML1 · PN1 9.000 BTU
  box(5.73, 5.95, 1.15, 1.95, H1 + 2.3, H1 + 2.6, mat.ml, U);        // ML2 · PN2 9.000 BTU
  box(13.05, 13.95, 3.93, 4.15, H1 + 2.3, H1 + 2.6, mat.ml, U);      // ML3 · PN3 12.000 BTU
  box(17.65, 17.95, 1.05, 1.85, H1 + .9, H1 + 1.45, mat.dn, U);      // DN1 + DN3: giá 2 tầng trên tường sau
  box(17.65, 17.95, 1.05, 1.85, H1 + 1.65, H1 + 2.2, mat.dn, U);
  box(16.0, 16.75, 0.05, 0.35, H1 + 2.6, H1 + 3.15, mat.dn, U);      // DN2 treo cao trên tường hông

  // ---------- phương án sân trước + rào sắt khi mua thêm 3,5 m đất (cong-truoc.html, chưa chốt; ẩn mặc định) ----------
  // Số liệu lấy theo SAN trong cong-truoc.html: ranh mới X = −3,5, cột sắt 0,1, ngưỡng −0,28, sân −0,27 → −0,16 sát tam cấp
  const SAN = new THREE.Group(); SAN.visible = false; scene.add(SAN);
  const NOW = [roadNow, walkNow, step1];               // các khối của hiện trạng, ẩn khi bật phương án
  const sb = (...a) => { const m = box(...a); if (m) boxes.pop(); return m; };   // không tính vào va chạm của di-bo
  const SD = 3.5, CT = 0.1, GX = -SD + CT / 2, ZC = 2.0, ZB = -0.24, ZD = 0.6;
  mat.iron = M(0x4a4f55, { roughness: .6, metalness: .3 }); mat.conc = M(0xbab5ab); mat.grate = M(0x3a3d40, { roughness: .5 });
  sb(-SD - 7, -SD - 2, -12, 16, ROAD, ROAD + .01, mat.road, SAN);       // đường lùi ra theo ranh mới
  sb(-SD - 2, -SD, -12, 16, ROAD, ROAD + .02, mat.walk, SAN);           // vỉa hè trước rào
  sb(-SD - 2, 0, -12, 0, ROAD, ROAD + .02, mat.walk, SAN); sb(-SD - 2, 0, 4.2, 16, ROAD, ROAD + .02, mat.walk, SAN);
  sb(-SD, -SD + CT + .2, 0, 4.2, ROAD, -0.28, mat.conc, SAN);           // ngưỡng
  sb(-SD + CT, -SD + CT + .2, CT, 4.2 - CT, -0.29, -0.285, mat.grate, SAN);   // nắp rãnh thu nước
  {   // sân bê tông dốc từ rãnh (−0,27) lên sát tam cấp (−0,16)
    const X1 = -SD + CT + .2, X2 = -0.3, z1 = -0.27, z2 = -0.16, L = X2 - X1;
    const m = new THREE.Mesh(new THREE.BoxGeometry(4.2, .12, Math.hypot(L, z2 - z1)), mat.conc);
    m.position.set(WX(2.1), (z1 + z2) / 2 - .06, (X1 + X2) / 2); m.rotation.x = -Math.atan2(z2 - z1, L);
    m.receiveShadow = true; SAN.add(m);
  }
  for (const Y of [0, 4.2 - CT]) sb(-SD, -SD + CT, Y, Y + CT, ROAD, ZC + .05, mat.iron, SAN);   // cột sắt hộp 100
  for (let i = 0; i < 4; i++) {        // 4 cánh cửa rào xếp, đang đóng
    const a = CT + i * 1.0 + .01, b = a + .98;
    sb(GX - .02, GX + .02, a, b, ZB, ZD, mat.iron, SAN);                 // tấm đặc dưới
    sb(GX - .02, GX + .02, a, b, ZC - .05, ZC, mat.iron, SAN);           // thanh trên
    for (const y of [a, b - .04]) sb(GX - .02, GX + .02, y, y + .04, ZB, ZC, mat.iron, SAN);
    for (let y = a + .12; y < b - .06; y += .12) sb(GX - .01, GX + .01, y - .01, y + .01, ZD, ZC, mat.iron, SAN);
  }
  for (const Y of [0.03, 4.17]) {      // rào sắt hông (chỗ chưa có tường nhà bên)
    sb(-SD + CT, 0, Y - .015, Y + .015, ZC - .05, ZC, mat.iron, SAN); sb(-SD + CT, 0, Y - .015, Y + .015, ZD - .03, ZD, mat.iron, SAN);
    for (let X = -SD + CT + .12; X < -0.05; X += .12) sb(X - .01, X + .01, Y - .01, Y + .01, -0.22, ZC, mat.iron, SAN);
  }
  // ---------- lồng sắt kín trùm sân trước: 2 kiểu mái LONG_PA (long-sat.html), mỗi kiểu một nhóm, ẩn mặc định ----------
  // Vách trước, 2 vách hông và mái kín, nối lên sát đáy ban công (X = −1,2, +3,48); dưới ban công đã có sàn bê tông che.
  const LONG = {};
  const P3 = (X, Y, z) => new THREE.Vector3(WX(Y), z, X);
  function bar(a, b, t, m, g) {        // thanh sắt thẳng giữa 2 điểm (X, Y, z)
    const A = P3(...a), B = P3(...b), mesh = new THREE.Mesh(new THREE.BoxGeometry(t, t, A.distanceTo(B)), m);
    mesh.position.copy(A).add(B).multiplyScalar(.5); mesh.lookAt(B); mesh.castShadow = true; g.add(mesh);
  }
  mat.mesh = M(0x30363c, { transparent: true, opacity: .32, depthWrite: false, side: THREE.DoubleSide, roughness: .6 });
  mat.spike = M(0x8a9097, { metalness: .5, roughness: .4 });
  mat.ton = M(0xc9ced2, { roughness: .5, metalness: .3, side: THREE.DoubleSide });   // tôn cách nhiệt PU, mặt trên tôn lạnh
  const XBC = -1.2, ZBC = H1 - 0.3, Y0 = CT / 2, Y1 = 4.2 - CT / 2;
  function sideMesh(Y, prof, g) {      // lưới vách hông theo biên dạng prof = [[X, z], …] (vẽ trong mặt phẳng X–z)
    const s = new THREE.Shape(); prof.forEach(([X, z], i) => i ? s.lineTo(X, z) : s.moveTo(X, z));
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s), mat.mesh); m.rotation.y = -Math.PI / 2; m.position.x = WX(Y); g.add(m);
  }
  function quad(a, b, c, d, g, m = mat.mesh) {   // tấm phẳng qua 4 điểm (X, Y, z)
    const geo = new THREE.BufferGeometry().setFromPoints([a, b, c, a, c, d].map(p => P3(...p)));
    geo.computeVertexNormals(); const q = new THREE.Mesh(geo, m); g.add(q); return q;
  }
  for (const v of LONG_PA) {
    const g = LONG[v.id] = new THREE.Group(); g.visible = false; SAN.add(g);
    const zF = v.zTruoc, roof = v.kieu === 'doc' ? X => zF + (ZBC - .06 - zF) * (X - GX) / (XBC - GX) : () => zF;
    // cột 4 góc kéo lên mái, dầm trên vách trước, nan dọc phần trên cửa rào
    for (const Y of [0, 4.2 - CT]) { sb(-SD, -SD + CT, Y, Y + CT, ZC + .05, zF, mat.iron, g); sb(XBC - CT, XBC, Y, Y + CT, ZC, roof(XBC), mat.iron, g); }
    bar([GX, Y0, ZC + .05], [GX, Y1, ZC + .05], .05, mat.iron, g); bar([GX, Y0, zF], [GX, Y1, zF], .06, mat.iron, g);
    for (let y = Y0 + .12; y < Y1 - .06; y += .12) bar([GX, y, ZC + .05], [GX, y, zF], .02, mat.iron, g);
    quad([GX - .03, 0, ROAD], [GX - .03, 4.2, ROAD], [GX - .03, 4.2, zF], [GX - .03, 0, zF], g);   // lưới chống leo vách trước
    // vách hông: lưới từ chân lên mái, dưới ban công lên sát đáy ban công; thanh sắt viền trên
    const prof = [[-SD, ROAD], [0, ROAD], [0, ZBC], [XBC, ZBC], [XBC, roof(XBC)], [GX, zF], [-SD, zF]];
    for (const Y of [0.03, 4.17]) {
      sideMesh(Y, prof, g);
      bar([GX, Y, zF], [XBC, Y, roof(XBC)], .05, mat.iron, g); bar([XBC, Y, roof(XBC)], [XBC, Y, ZBC], .05, mat.iron, g); bar([XBC, Y, ZBC], [0, Y, ZBC], .05, mat.iron, g);
      for (let X = -SD + CT + .12; X < -0.05; X += .12) bar([X, Y, ZC], [X, Y, X < XBC ? roof(X) : ZBC], .02, mat.iron, g);
    }
    // mái: xà dọc mỗi ~1 m, xà ngang mỗi ~0,6 m
    for (const y of [Y0, 1.075, 2.1, 3.125, Y1]) bar([GX, y, zF], [XBC, y, roof(XBC)], .05, mat.iron, g);
    for (let X = GX; X <= XBC + 1e-6; X += (XBC - GX) / 4) bar([X, Y0, roof(X)], [X, Y1, roof(X)], .04, mat.iron, g);
    for (let y = Y0 + .05; y < Y1; y += .1) bar([XBC - .02, y, ZBC - .02], [XBC - .25, y, ZBC - .3], .015, mat.spike, g);   // chông dưới mép ban công
    const XT = v.tonTu, rp = X => roof(X) + .03;
    quad([XT, 0, rp(XT) + .01], [XT, 4.2, rp(XT) + .01], [XBC, 4.2, rp(XBC) + .01], [XBC, 0, rp(XBC) + .01], g, mat.ton);   // tôn PU sát nhà
    if (v.kieu === 'doc') {            // tấm lấy sáng rỗng ruột phía ngoài, máng xối ở mép trước
      quad([GX, 0, rp(GX)], [GX, 4.2, rp(GX)], [XT, 4.2, rp(XT)], [XT, 0, rp(XT)], g, mat.poly);
      sb(GX - .15, GX, 0, 4.2, zF - .05, zF + .05, mat.iron, g);
    } else {                           // lưới phẳng, vách lưới đứng lên đáy ban công, hàng chông chống trèo
      quad([GX, 0, zF + .02], [GX, 4.2, zF + .02], [XT, 4.2, zF + .02], [XT, 0, zF + .02], g);
      quad([XBC, 0, zF], [XBC, 4.2, zF], [XBC, 4.2, ZBC], [XBC, 0, ZBC], g);
      for (let y = Y0 + .05; y < Y1; y += .1) bar([GX, y, zF], [GX - .2, y, zF + .22], .015, mat.spike, g);
    }
  }

  // 4 xe máy dọc hai bên, đầu xe quay vào nhà, chừa lối giữa 1,2 m
  const bikeCol = [0xb23a3a, 0x2f5d8a, 0xe7e2d6, 0x2b2b2b].map(c => M(c, { roughness: .4 }));
  const tire = M(0x1c1c1c), wg = new THREE.CylinderGeometry(.27, .27, .1, 20);
  [[0.2, 0.85], [0.85, 1.5], [2.7, 3.35]].forEach(([a, b], i) => {
    const Y = (a + b) / 2, X1 = -2.4, X2 = -0.62, zg = -0.27 + ((X1 + X2) / 2 + 3.2) / 2.9 * .11;   // mặt sân dưới xe
    for (const X of [X1 + .3, X2 - .3]) { const w = new THREE.Mesh(wg, tire); w.rotation.z = Math.PI / 2; w.position.set(WX(Y), zg + .27, X); w.castShadow = true; SAN.add(w); }
    sb(X1 + .35, X2 - .4, Y - .16, Y + .16, zg + .32, zg + .62, bikeCol[i], SAN);       // thân, yên
    sb(X1 + .2, X1 + .75, Y - .14, Y + .14, zg + .62, zg + .78, mat.rail, SAN);
    sb(X2 - .42, X2 - .34, Y - .05, Y + .05, zg + .3, zg + 1.0, mat.rail, SAN);        // cổ lái
    sb(X2 - .42, X2 - .36, Y - .33, Y + .33, zg + .98, zg + 1.02, mat.rail, SAN);      // ghi đông
  });
  // góc thú cưng sát nhà phía cầu thang (dưới mái tôn và ban công): thảm, chuồng gỗ có mái
  sb(-2.3, -0.4, 3.4, 4.12, -0.2, -0.18, M(0x7a8f6a), SAN);
  sb(-1.9, -1.2, 3.45, 4.05, -0.18, 0.42, mat.wood, SAN); sb(-1.95, -1.15, 3.4, 4.1, 0.42, 0.48, M(0xa23b2a), SAN);
  label(SAN, -1.0, 2.1, 1.1, 'SÂN TRƯỚC', '3 xe máy · góc thú cưng');

  // ---------- ánh sáng ----------
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f86, .75));
  const sun = new THREE.DirectionalLight(0xffffff, .75);
  sun.position.set(13.2, 22, -4); sun.target.position.set(2.1, 0, 9);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 60 });
  scene.add(sun, sun.target);

  return { scene, base, G, U, RF, CEIL, LG, LU, SAN, NOW, LONG, sun, boxes, WX, H1, H2, ROAD };
}
