let ms = {f:{dom:{}}};
ms.pd = [];
ms.f.cre = () => {
    ms.pd = [];
    for (let i = 0;i < sta.allkana2.length;i++) {
        let msd = sta.kana[sta.allkana2[i]].sta;
        let msds = "";
        for (let i2 = 0;i2 < msd.length;i2++) {
            if (mc[msd[i2][0]] != void 0) {
                //console.log(mc[msd[i2][0]])
                let msdc = pae(...mc[msd[i2][0]]);
                msds += `${(i2 == 0) ? "M" : "L"} ${(msdc.x)/* - 128) * 20*/} ${(msdc.y/* - 46*/) /* -20*/} `;
            }
        } msds = `<path d="${msds}"></path>`;
        ms.pd.push(msds);
    }
    console.log(ms.pd);
    document.getElementById("mcsvgbase").innerHTML = ms.pd.join("");
    return ms.pd;
};
ms.f.rcre = () => {
    if (data2.length == 0) return false;
    ms.pd2 = [];
    for (let i = 0;i < data2.length;i++) {
        if (data2[i].line.typec() == 2) continue;
        let msds = "";
        for (let i2 = 0;i2 < data2[i].sta.length;i2++) {
            if (mc[data2[i].sta[i2][0]] == void 0) continue;
            let msdc = pae(...mc[data2[i].sta[i2][0]]);
            msds += `${(i2 == 0 && ms.pd2.length == 0) ? "M" : "L"} ${(msdc.x)} ${(msdc.y)} `;
        }
        ms.pd2.push(msds);
    } if (ms.pd2.length == 0) return false;
    document.getElementById("mcsvgmain").innerHTML = `<path d="${ms.pd2.join(" ")}"></path>`;
};

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

// 日本地図が真っ直ぐ・歪み最小になる基準設定
const LON_0 = 137.5; // 中央経線（ここが画面上で完全に垂直になる）
const LAT_0 = 37.5;  // 基準緯度（日本の中心付近）
const LAT_1 = 30.0;  // 標準緯線1（南側）
const LAT_2 = 45.0;  // 標準緯線2（北側）

// 定数の事前計算（ここは固定値なので一度だけ計算）
const phi0 = LAT_0 * DEG2RAD;
const phi1 = LAT_1 * DEG2RAD;
const phi2 = LAT_2 * DEG2RAD;
const lambda0 = LON_0 * DEG2RAD;

const n = Math.log(Math.cos(phi1) / Math.cos(phi2)) /
          Math.log(Math.tan(Math.PI / 4 + phi2 / 2) / Math.tan(Math.PI / 4 + phi1 / 2));
const F = (Math.cos(phi1) * Math.pow(Math.tan(Math.PI / 4 + phi1 / 2), n)) / n;
const rho0 = F / Math.pow(Math.tan(Math.PI / 4 + phi0 / 2), n);

/**
 * 緯度・経度 → 傾きのない円錐図法の平面座標 (x, y) に変換
 */
function pae(lon, lat, scale = 3800, offsetX = 500, offsetY = 560) {
    [lon,lat] = [lat,lon];
  const phi = lat * DEG2RAD;
  const lambda = lon * DEG2RAD;

  const rho = F / Math.pow(Math.tan(Math.PI / 4 + phi / 2), n);
  const theta = n * (lambda - lambda0);

  // 中央経線(137.5度)のときは theta=0 になり、x=0（真っ直ぐ垂直）になる
  const x = rho * Math.sin(theta);
  const y = -(rho0 - rho * Math.cos(theta)); // 画面下向きがY正なので反転

  return {
    x: offsetX + x * scale,
    y: offsetY + y * scale
  };
};let isTouching = false;
window.addEventListener("load",(e) => {
//ms.f.cre();
//ms.f.dom.open();

    const container = document.getElementById('mcsvg');
  const svg = document.getElementById('mcsvg');

  // 初期の viewBox [x, y, width, height]
  let [vx, vy, vw, vh] = svg.getAttribute('viewBox').split(' ').map(Number);
// SVGコンテンツ本来の全体領域（viewBoxの初期基準）
const CONTENT_X = 0;
const CONTENT_Y = 0;
const CONTENT_W = vw;
const CONTENT_H = vh;

function clampPosition() {
  // 1. ズームアウトして画面のほうがコンテンツより大きくなった場合（中央に固定）
  if (vw >= CONTENT_W) {
    vx = CONTENT_X - (vw - CONTENT_W) / 2;
  } else {
    // コンテンツより拡大している場合：左端(CONTENT_X) 〜 右端(CONTENT_X + CONTENT_W - vw) の間に制限
    const minX = CONTENT_X;
    const maxX = CONTENT_X + CONTENT_W - vw + 50;
    vx = Math.min(Math.max(vx, minX), maxX);
  }

  // 2. 縦方向も同様に制限
  if (vh >= CONTENT_H) {
    vy = CONTENT_Y - (vh - CONTENT_H) / 2;
  } else {
    const minY = CONTENT_Y;
    const maxY = CONTENT_Y + CONTENT_H - vh + 50; //50はpadding
    vy = Math.min(Math.max(vy, minY), maxY);
  }
}

function updateViewBox() {
  clampPosition(); // ★描画を更新する直前に必ず位置を制限する
  svg.setAttribute('viewBox', `${vx} ${vy} ${vw} ${vh}`);
}

  // ★追加：初期幅と倍率の上限・下限を設定
  const initialW = vw;
  const MIN_SCALE = 0.9; // 最小0.9倍（縮小の下限）
  const MAX_SCALE = 25.0; // 最大25.0倍（拡大の上限）

  // 共通のズーム計算関数
  function zoomAt(clientX, clientY, zoomFactor) {
    const rect = svg.getBoundingClientRect();
    const mx = (clientX - rect.left) / rect.width;
    const my = (clientY - rect.top) / rect.height;

    // 制限範囲内の新しい幅を計算
    const minW = initialW / MAX_SCALE; // 拡大の上限 = viewBoxの最小幅
    const maxW = initialW / MIN_SCALE; // 縮小の下限 = viewBoxの最大幅

    let newW = vw * zoomFactor;
    newW = Math.min(Math.max(newW, minW), maxW); // minW 〜 maxW の間に収める

    // 実際に適用された倍率から newH を算出（縦横比を維持するため）
    const actualFactor = newW / vw;
    const newH = vh * actualFactor;

    vx += (vw - newW) * mx;
    vy += (vh - newH) * my;
    vw = newW;
    vh = newH;

    updateViewBox();
  }

  // 共通のパン（移動）計算関数
  function panBy(dxPx, dyPx) {
    const rect = svg.getBoundingClientRect();
    vx -= dxPx * (vw / rect.width);
    vy -= dyPx * (vh / rect.height);
    updateViewBox();
  }

  // ==========================================
  // 1. PC操作（マウスホイール・ドラッグ）
  // ==========================================
  container.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 0.9 : 1.1;
    zoomAt(e.clientX, e.clientY, zoomFactor);
  }, { passive: false });

  let isDragging = false;
  let lastX = 0, lastY = 0;

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    container.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    panBy(e.clientX - lastX, e.clientY - lastY);
    lastX = e.clientX;
    lastY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
    container.style.cursor = 'grab';
  });

  // ==========================================
  // 2. スマホ操作（1本指移動・2本指ピンチズーム）
  // ==========================================
  let initialPinchDist = null;
  let lastTouchX = 0, lastTouchY = 0;

  // 2点間の距離を計算
  function getDistance(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  // 2点の中間座標を計算
  function getMidpoint(t1, t2) {
    return {
      x: (t1.clientX + t2.clientX) / 2,
      y: (t1.clientY + t2.clientY) / 2
    };
  }
  container.addEventListener('touchstart', (e) => {
      if (!container.contains(e.target)) return;
      isTouching = true;
    if (e.touches.length === 1) {
      // 1本指：移動開始
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
      // 2本指：ピンチ開始
      initialPinchDist = getDistance(e.touches[0], e.touches[1]);
    }
  }, { passive: false });

  container.addEventListener('touchmove', (e) => {
    if (!isTouching) return;
    e.preventDefault(); // 画面全体のスクロールを防止

    if (e.touches.length === 1 && initialPinchDist === null) {
      // 1本指でのスワイプ移動
      const touch = e.touches[0];
      panBy(touch.clientX - lastTouchX, touch.clientY - lastTouchY);
      lastTouchX = touch.clientX;
      lastTouchY = touch.clientY;

    } else if (e.touches.length === 2 && initialPinchDist !== null) {
      // 2本指でのピンチズーム
      const currentDist = getDistance(e.touches[0], e.touches[1]);
      const mid = getMidpoint(e.touches[0], e.touches[1]);

      // 指を広げた(currentDist > initial)ときは viewBox を小さく（拡大）する
      const zoomFactor = initialPinchDist / currentDist;
      zoomAt(mid.x, mid.y, zoomFactor);

      initialPinchDist = currentDist;
    }
  }, { passive: false });

  container.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) {
      initialPinchDist = null;
    }
    // 2本指から1本指に戻したとき、画面がガクッと飛ぶのを防ぐため座標を更新
    if (e.touches.length === 1) {
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
    } else if (e.touches.length == 0) isTouching = false;
  });
    
document.getElementById('save-btn').addEventListener('click', () => {
    const svg  = document.getElementById("mcsvg").cloneNode(true);

// ★追加：SVGタグ自体に付いている枠線（border）や余白をリセット
svg.style.border = 'none';
svg.style.outline = 'none';
svg.style.boxShadow = 'none';
    // 1. SVGをXML文字列に変換
    const serializer = new XMLSerializer();
    let svgString = serializer.serializeToString(svg);

    // 名前空間が抜けている場合の補完（単体画像として読み込むために必須）
    if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
      svgString = svgString.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }

    // 2. SVG文字列からBlob URLを作成
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    // 3. Imageオブジェクトに読み込ませてCanvasに描画
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      // 出力画像の解像度（ここでは800x600。高画質にしたい場合は2倍などにする）
      canvas.width = 1600;
      canvas.height = 1600;

      const ctx = canvas.getContext('2d');
      
      // JPEGで保存する場合や背景を白にしたい場合はコメントアウトを解除
      // ctx.fillStyle = '#ffffff';
      // ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url); // メモリ解放
      // 4. CanvasをPNG画像に変換して自動ダウンロード
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = 'output.png';
      a.click();
    };

    img.src = url;
  });
    
});
ms.f.dom.open = () => {
    document.getElementById("mapbox").style.display = "inline";
    if (!document.querySelector(`script[src^="./mapcode.js"]`)) {
        const script = document.createElement('script');
        script.src = "./mapcode.js?v=20270101";
        script.onload = function () {
            ms.f.cre();
            ms.f.rcre();
        };
        document.head.appendChild(script);
    } else ms.f.rcre();
};ms.f.dom.close = () => {
    document.getElementById("mapbox").style.display = "none";
};
