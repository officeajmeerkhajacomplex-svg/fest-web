import { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";

const ASSET_BASE = import.meta.env.VITE_ASSET_BASE || "https://www.sibaq.in/assets/";
const asset = (filename) => ASSET_BASE + filename;

// The desktop coordinates below are taken from the original scene's 1512 × 5376 artboard.
const DESKTOP_LAYERS = [
  ["sky", 0, 0, 1512, 2016, "sky-ZED8Sk8b.webp"],
  ["clouds", -60, 0, 1632, 1553, "clouds-T_nHbXaT.webp", "drift"],
  ["trees-far", 61, 551, 1473, 486, "trees-far-Cc2iPGRA.webp", "drift"],
  ["hills", 0, 643, 1512, 620, "hills-HKUNKBJw.webp"],
  ["bike-shadow", 524, 779, 464, 80, "bike-shadow.webp"],
  ["rider", 444, 291, 623, 492, "rider-yJ1F2EJV.webp", "swing"],
  ["hand", 0, 0, 605, 419, "hand-CQJYcuh_.webp", "sway"],
  ["coral-bushes", 0, 0, 1512, 301, "coral-bushes-DutwcLm_.webp", null, [-1, 0, 0, 1, 1512, 680]],
  ["star-1", 1084, 386, 351, 308, "star-1-Cxn6Led9.webp", "twinkle"],
  ["star-2", 195, 239, 249, 218, "star-1-Cxn6Led9.webp", "twinkle"],
  ["horizon", 0, 794, 1512, 656, "horizon-BGSbb4ig.webp"],
  ["sun", 411, 919, 652, 652, "sun-_Fh0ohgK.webp", "breathe"],
  ["intro-ground", 0, 1516, 1512, 954, "intro-ground-CJhezMZS.webp"],
  ["mountains", 0, 1225, 1512, 362, "mountains-B8xGV3cT.webp"],
  ["camel-grass", -22, 1492, 1557, 190, "camel-grass-BMn6LvvU.webp", "wave"],
  ["camel", -150, -245, 1812, 2396, "camel-body-jRT5zr_b.webp", "breathe"],
  ["river", 0, 2222, 1513, 3730, "river-BcFcV8e4.webp", "shimmer"],
  ["gem-1", 129, 4068, 150, 153, "gem-1-BuiPWWdR.webp", "roam"],
  ["gem-2", 909, 4568, 142, 145, "gem-1-BuiPWWdR.webp", "roam"],
  ["puddle", 1172, 1792, 529, 94, "puddle-CT3uQdFf.webp", "float", [0.9998, -0.022, 0.022, 0.9998, -39.1273, 26.2157]],
  ["light-rays", 0, 2715, 1513, 2014, "light-rays-CBomL6ze.webp", "twinkle"],
  ["fish-small", 147, 3504, 491, 413, "fish-small-DWPcevhz.webp", "swim"],
  ["lilypads", -53, 4740, 1620, 494, "lilypads-BmmKS666.webp", "wave"],
  ["bubble-1", 540, 3919, 257, 257, "bubble-1-CQYI0fIG.webp", "float"],
  ["bubble-2", 294, 3824, 233, 233, "bubble-1-CQYI0fIG.webp", "float"],
  ["bubble-3", 590, 3519, 197, 197, "bubble-3-DysyKqYL.webp", "float"],
  ["goldfish", 558, 3977, 790, 931, "goldfish-BLsIpqgP.webp", "swim"],
  ["moon", 241, 4420, 221, 221, "moon-BxSHmMhP.webp", "orbit"],
  ["bubble-4", 724, 3625, 398, 398, "bubble-4-B9_Q3PRD.webp", "float"],
  ["word-your", 936, 120, 472, 389, "word-your-UB96w87g.webp", "sway"],
  ["saturn", 1007, 3424, 176, 98, "saturn-D_XBcTcu.webp", "orbit"],
  ["star-3", 348, 4218, 244, 214, "star-1-Cxn6Led9.webp", "twinkle"],
  ["star-4", 1214, 3128, 201, 176, "star-1-Cxn6Led9.webp", "twinkle"],
  ["star-5", 564, 2522, 201, 176, "star-1-Cxn6Led9.webp", "twinkle"],
  ["sand", -4, 4872, 1512, 504, "sand-DWEr0zjL.webp"],
  ["footer-your", 141, 4938, 164, 135, "word-your-UB96w87g.webp", "sway"],
  ["footer-logo", 346, 4938, 269, 147, "footer-logo-DEGXzK5L.webp"],
  ["hand-green", 24, 1568, 275, 457, "hand-green-B-ZVE9qH.webp", "sway", [0.7218, 0.6921, -0.6921, 0.7218, 1091.9751, 419.4075]],
  ["eye-1", 341, 2267, 164, 87, "eye-body-_b8uR8JW.webp", "blink", [0.9968, -0.0803, 0.0803, 0.9968, -180.8972, 34.6912]],
  ["eye-2", 992, 1765, 160, 85, "eye-body-_b8uR8JW.webp", "blink", [0.931, 0.365, -0.365, 0.931, 712.6852, -240.2648]],
  ["rock-1", -10, 2664, 653, 647, "rock-1-BxFhrBNl.webp", "reveal"],
  ["rock-2", 883, 2688, 685, 633, "rock-2-Cmh_L0vf.webp", "reveal"],
  ["rock-3", 458, 2247, 665, 659, "rock-1-BxFhrBNl.webp", "reveal"],
  ["rock-4", 1173, 2425, 405, 332, "rock-4-CRtpbJ1Q.webp", "reveal"],
  ["grass-1", 1348, 2221, 477, 601, "grass-1-CtpHmDt7.webp", "sway"],
  ["grass-2", -150, 2077, 477, 601, "grass-1-CtpHmDt7.webp", "sway"],
  ["bank", -24, 2459, 383, 183, "bank-4ekYV7Ym.webp", "sway"],
  ["grass-3", 0, 0, 696, 876, "grass-1-CtpHmDt7.webp", "sway", [-0.9517, 0.307, 0.307, 0.9517, 1668.41, 3311]],
];

// Original desktop node order from the source scene bundle. These preserve its stacking order.
const DESKTOP_LAYER_ORDER = {
  sky: 1, clouds: 2, "trees-far": 3, hills: 4, "bike-shadow": 5, rider: 6, hand: 7,
  "coral-bushes": 8, "star-1": 9, "star-2": 10, horizon: 12, sun: 13,
  "intro-ground": 15, mountains: 16, "camel-grass": 18, camel: 19, river: 20,
  "gem-1": 21, "gem-2": 22, puddle: 24, "light-rays": 25, "fish-small": 26,
  lilypads: 27, "bubble-1": 28, "bubble-2": 29, "bubble-3": 30, goldfish: 32,
  moon: 34, "bubble-4": 35, "word-your": 37, saturn: 38, "star-3": 39,
  "star-4": 40, "star-5": 41, sand: 42, "footer-your": 44, "footer-logo": 45,
  "hand-green": 47, "eye-1": 48, "eye-2": 49, "rock-1": 50, "rock-2": 52,
  "rock-3": 54, "rock-4": 56, "grass-1": 58, "grass-2": 59, bank: 60, "grass-3": 61,
};

const DESKTOP_VECTOR_GROUPS = [
  { id: "v12-group", z: 11 },
  { id: "v19-group", z: 14 },
  { id: "v22-group", z: 17 },
  { id: "v24-group", z: 23 },
  { id: "v39-group", z: 33 },
  { id: "v53-group", z: 43 },
  { id: "v83-group", z: 53 },
  { id: "v86-group", z: 55 },
  { id: "v89-group", z: 57 },
];

// Mobile artboard coordinates are separate: the original site uses a compact portrait composition.
const MOBILE_LAYERS = [
  ["sky", 0, 0, 390, 1050, "sky-ZED8Sk8b.webp"],
  ["cloud-a", -30, 0, 260, 180, "cloud-full-a-B6StOGPp.webp", "drift"],
  ["cloud-b", 230, 30, 190, 90, "cloud-full-d-GpOiwpAG.webp", "drift"],
  ["hand", -14, 0, 175, 205, "hand-CQJYcuh_.webp", "sway"],
  ["rider", 70, 330, 250, 230, "rider-yJ1F2EJV.webp", "swing"],
  ["hills", 0, 485, 390, 235, "hills-HKUNKBJw.webp"],
  ["coral", 0, 565, 390, 120, "coral-bushes-DutwcLm_.webp"],
  ["sun", 85, 790, 220, 220, "sun-_Fh0ohgK.webp", "breathe"],
  ["horizon", 0, 760, 390, 250, "horizon-BGSbb4ig.webp"],
  ["mountains", 0, 955, 390, 175, "mountains-B8xGV3cT.webp"],
  ["intro-ground", 0, 1035, 390, 500, "intro-ground-CJhezMZS.webp"],
  ["camel", -48, 770, 486, 690, "camel-body-jRT5zr_b.webp", "breathe"],
  ["camel-grass", -10, 1330, 410, 110, "camel-grass-BMn6LvvU.webp", "wave"],
  ["word-your", 122, 18, 155, 146, "word-your-UB96w87g.webp", "sway"],
  ["hand-green", -10, 1210, 100, 180, "hand-green-B-ZVE9qH.webp", "sway"],
  ["eye-1", 245, 1305, 52, 30, "eye-body-_b8uR8JW.webp", "blink"],
  ["puddle", 265, 1200, 130, 45, "puddle-CT3uQdFf.webp", "float"],
  ["river", 0, 1535, 390, 3100, "river-BcFcV8e4.webp", "shimmer"],
  ["bank", -25, 1540, 160, 95, "bank-4ekYV7Ym.webp", "sway"],
  ["grass-1", 325, 1560, 120, 190, "grass-1-CtpHmDt7.webp", "sway"],
  ["rock-4", 165, 1570, 245, 205, "rock-4-CRtpbJ1Q.webp", "reveal"],
  ["rock-1", -24, 1780, 220, 220, "rock-1-BxFhrBNl.webp", "reveal"],
  ["rock-2", 190, 1930, 235, 205, "rock-2-Cmh_L0vf.webp", "reveal"],
  ["rock-3", -28, 2075, 250, 205, "rock-2-Cmh_L0vf.webp", "reveal"],
  ["light-rays", 0, 2240, 390, 1400, "light-rays-CBomL6ze.webp", "twinkle"],
  ["fish-small", -14, 2550, 165, 145, "fish-small-DWPcevhz.webp", "swim"],
  ["goldfish", 65, 3580, 280, 330, "goldfish-BLsIpqgP.webp", "swim"],
  ["moon", 195, 2750, 92, 92, "moon-BxSHmMhP.webp", "orbit"],
  ["saturn", 295, 2750, 82, 46, "saturn-D_XBcTcu.webp", "orbit"],
  ["gem-1", 110, 2895, 70, 72, "gem-1-BuiPWWdR.webp", "roam"],
  ["gem-2", 285, 3420, 65, 68, "gem-1-BuiPWWdR.webp", "roam"],
  ["bubble-4", 35, 2790, 315, 315, "bubble-4-B9_Q3PRD.webp", "float"],
  ["bubble-1", 170, 3050, 220, 220, "bubble-1-CQYI0fIG.webp", "float"],
  ["bubble-3", 30, 3270, 165, 165, "bubble-3-DysyKqYL.webp", "float"],
  ["lilypads", -20, 3660, 430, 260, "lilypads-BmmKS666.webp", "wave"],
  ["sand", -8, 3885, 410, 150, "sand-DWEr0zjL.webp"],
  ["footer-your", 30, 4130, 98, 82, "word-your-UB96w87g.webp", "sway"],
  ["footer-logo", 135, 4130, 220, 120, "footer-logo-DEGXzK5L.webp"],
];

const DESKTOP_STATS = [
  { value: "40+", label: "Institutions", x: 795.5, y: 2645.1, size: 104, rock: "rock-4", width: 330 },
  { value: "20+", label: "States", x: 1302.2, y: 2560.9, size: 81, rock: "rock-4", width: 230 },
  { value: "5k+", label: "Candidates", x: 310.4, y: 3048, size: 120, rock: "rock-1", width: 330 },
  { value: "520+", label: "Programs", x: 1167.9, y: 3036, size: 96, rock: "rock-2", width: 360 },
];

const MOTION = {
  clouds: { duration: 20, amp: 16 }, "cloud-a": { duration: 20, amp: 14 }, "cloud-b": { duration: 24, amp: 12 },
  "trees-far": { duration: 22, amp: 8 }, hand: { duration: 5, amp: 1.8 }, rider: { duration: 4.6, amp: 8 },
  camel: { duration: 6, amp: 0.006 }, sun: { duration: 7, amp: 0.012 }, puddle: { duration: 5, amp: 4 },
  "light-rays": { duration: 7, amp: 0.25 }, "fish-small": { duration: 14, amp: 40 }, goldfish: { duration: 18, amp: 60 },
  lilypads: { duration: 4.2, amp: 3.2 },
  moon: { duration: 40, orbit: { u: [710.83, -223.03], v: [91.76, 292.45], t0: -102.3 } },
  saturn: { duration: 70, orbit: { u: [710.83, -223.03], v: [91.76, 292.45], t0: -155.2 } },
  "gem-1": { duration: 22, amp: 24 }, "gem-2": { duration: 26, amp: 22 }, "hand-green": { duration: 5, amp: 3 },
  "eye-1": { duration: 5.4, amp: 0.1 }, "eye-2": { duration: 6.5, amp: 0.1 },
  "grass-1": { duration: 5, amp: 1.5 }, "grass-2": { duration: 6, amp: 1.5 }, "grass-3": { duration: 5.5, amp: 1.5 },
  "star-1": { duration: 2.2, amp: 0.25 }, "star-2": { duration: 2.8, amp: 0.25 },
  "star-3": { duration: 2.4, amp: 0.25 }, "star-4": { duration: 2.4, amp: 0.25 }, "star-5": { duration: 2.4, amp: 0.25 },
  "bubble-1": { duration: 6.5, amp: 8 }, "bubble-2": { duration: 7.5, amp: 8 },
  "bubble-3": { duration: 8.5, amp: 8 }, "bubble-4": { duration: 9.5, amp: 8 },
  "rock-1": { duration: 6, amp: 0.01 }, "rock-2": { duration: 6, amp: 0.01 },
  "rock-3": { duration: 6, amp: 0.01 }, "rock-4": { duration: 6, amp: 0.01 },
};

const MOBILE_STATS = [
  { value: "40+", label: "Institutions", x: 237, y: 1658, size: 52, align: "center" },
  { value: "5k+", label: "Candidates", x: 114, y: 1827, size: 49, align: "center" },
  { value: "20+", label: "States", x: 270, y: 1957, size: 50, align: "center" },
  { value: "520+", label: "Programs", x: 138, y: 2123, size: 45, align: "center" },
];

const DESKTOP_COUNT = [
  { unit: "Seconds", value: "00", x: 689.6, y: 3621, size: 79, width: 210 },
  { unit: "Days", value: "00", x: 923.9, y: 3844.5, size: 128, width: 300 },
  { unit: "Minutes", value: "00", x: 409.6, y: 3957, size: 107, width: 250 },
  { unit: "Hours", value: "00", x: 670.3, y: 4056, size: 105, width: 260 },
];

const MOBILE_COUNT = [
  { unit: "Days", value: "00", x: 200.9, y: 2914.5, size: 128, width: 300 },
  { unit: "Hours", value: "00", x: 265.3, y: 3115.3, size: 105, width: 240 },
  { unit: "Minutes", value: "00", x: 141.4, y: 3275.2, size: 92, width: 215 },
  { unit: "Seconds", value: "00", x: 275.2, y: 3355.8, size: 57, width: 145 },
];

function PositionedImage({ layer, artboardWidth, artboardHeight, index, mobile = false }) {
  const [id, x, y, w, h, filename, loop, matrix] = layer;
  let motion = MOTION[id] || { duration: 6, amp: 8 };
  if (mobile && id === "moon") {
    motion = { duration: 40, orbit: { u: [276.5, 0], v: [0, 245.5], t0: -80 } };
  }
  if (mobile && id === "saturn") {
    motion = { duration: 9, amp: 6 };
  }
  const effectiveLoop = mobile && id === "saturn" ? "sway" : loop;
  let left = x;
  let top = y;
  if (matrix) {
    const [a, b, c, d, e, f] = matrix;
    left = e + a * x + c * y;
    top = f + b * x + d * y;
  }
  const style = {
    left: (left / artboardWidth) * 100 + "%",
    top: (top / artboardHeight) * 100 + "%",
    width: (w / artboardWidth) * 100 + "%",
    height: (h / artboardHeight) * 100 + "%",
    zIndex: mobile ? index + 1 : (DESKTOP_LAYER_ORDER[id] ?? index + 1),
    "--duration": `${motion.duration}s`,
    "--amp": motion.amp,
    ...(motion.orbit ? {
      "--ux": motion.orbit.u[0] + "px",
      "--uy": motion.orbit.u[1] + "px",
      "--vx": motion.orbit.v[0] + "px",
      "--vy": motion.orbit.v[1] + "px",
      "--t0": motion.orbit.t0 + "deg",
    } : {}),
    ...(matrix ? { transform: `matrix(${matrix[0]},${matrix[1]},${matrix[2]},${matrix[3]},0,0)`, transformOrigin: "0 0" } : {}),
  };
  return (
    <div
      className={`scene-layer ${effectiveLoop ? `loop-${effectiveLoop}` : ""} layer-${id}`}
      data-loop={effectiveLoop || ""}
      data-layer={id}
      data-reveal={loop === "reveal" ? "" : undefined}
      aria-hidden="true"
      style={style}
    >
      <img
        src={asset(filename)}
        alt=""
        loading={index < 12 ? "eager" : "lazy"}
        decoding="async"
        draggable="false"
      />
    </div>
  );
}

function VectorOverlay({ id, z }) {
  return (
    <img
      className="scene-vector"
      src={asset("vectors/" + id + ".svg")}
      alt=""
      aria-hidden="true"
      draggable="false"
      style={{ zIndex: z }}
    />
  );
}

function StageText({ mobile = false }) {
  const width = mobile ? 390 : 1512;
  const height = mobile ? 4650 : 5376;
  const stats = mobile ? MOBILE_STATS : DESKTOP_STATS.filter((item) => item.label === "Candidates");
  const counts = mobile ? MOBILE_COUNT : DESKTOP_COUNT;
  return (
    <>
      {!mobile && null}
      {mobile && (
        <>
          <div className="stage-heading mobile-brand-heading" style={{ left: "6%", top: "17.2%", width: "88%" }}>
            <span>DARUL HUDA</span><strong>SIBĀQ</strong>
          </div>
          <div className="stage-heading mobile-theme-copy" style={{ left: "8%", top: "30.3%", width: "84%" }}>
            <p>Darul Huda Islamic University presents SIBAQ 2026 under the theme “Make it Your Own,” inspiring young minds to reclaim their intellect, identity, and creativity in a world shaped by algorithms, trends, and artificial intelligence.</p>
            <p>Rooted in Islamic values, the theme encourages independent choice, authentic knowledge, taqwa, empathy, and originality, inspiring from Muslim artists and scholars who transformed learning into distinctive and meaningful creative expressions.</p>
          </div>
        </>
      )}
      <div className="stage-stats">
        {stats.map((item, index) => (
          <div
            className={`stage-stat stat-${index + 1}`}
            key={item.label}
            style={{
              left: (item.x / width) * 100 + "%",
              top: (item.y / height) * 100 + "%",
              fontSize: `clamp(${mobile ? 32 : 48}px, ${(item.size / width) * 100}vw, ${item.size}px)`,
            }}
          >
            <strong>{item.value}</strong><span>{item.label}</span>
          </div>
        ))}
      </div>
      <div className="stage-countdown">
        {counts.map((item) => (
          <div
            className={`stage-count count-${item.unit.toLowerCase()}`}
            key={item.unit}
            style={{
              left: (item.x / width) * 100 + "%",
              top: (item.y / height) * 100 + "%",
              width: (item.width / width) * 100 + "%",
              fontSize: `clamp(${mobile ? 32 : 50}px, ${(item.size / width) * 100}vw, ${item.size}px)`,
            }}
          >
            <strong>{item.value}</strong><span>{item.unit}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function Ropes({ mobile = false }) {
  return (
    <svg className={`swing-ropes ${mobile ? "mobile-ropes" : ""}`} viewBox={mobile ? "0 0 390 1000" : "0 0 1512 1300"} preserveAspectRatio="none" aria-hidden="true">
      {mobile ? (
        <>
          <path d="M84 0 C90 135 105 255 113 370" />
          <path d="M113 0 C130 125 148 280 158 375" />
          <path d="M146 0 C164 130 188 270 202 375" />
          <path d="M178 0 C196 126 222 270 237 386" />
        </>
      ) : (
        <>
          <path d="M420 0 C510 90 615 210 735 335" />
          <path d="M470 0 C580 110 690 230 795 345" />
          <path d="M520 0 C640 100 765 240 855 360" />
          <path d="M570 0 C690 115 815 255 915 372" />
        </>
      )}
    </svg>
  );
}

function FixedControls({ onMusic, menuOpen, setMenuOpen, musicMessage }) {
  return (
    <>
      <button className="menu-orb" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
        <img src={asset("menu-orb-Dy6IwZ5C.webp")} alt="" />
      </button>
      <button className="music-control" type="button" onClick={onMusic} aria-label="Theme song">
        <img src={asset("play-button-CmNZ_6qT.svg")} alt="" />
      </button>
      <div className="floating-tagline" aria-hidden="true">
        <span>MAKE IT</span><img src={asset("word-your-UB96w87g.webp")} alt="" /><span>own</span>
        <img className="tagline-pencil" src={asset("pencil-CGVT4ynv.webp")} alt="" />
      </div>
      {musicMessage && <div className="music-message" role="status">{musicMessage}</div>}
    </>
  );
}

function Navigation({ open, setOpen }) {
  const nav = [
    ["Home", "#home"], ["Theme", "#theme"], ["Statistics", "#statistics"],
    ["Countdown", "#countdown"], ["Gallery", "#gallery"], ["Contact", "#contact"],
    ["Downloads", "https://www.sibaq.in/downloads"], ["Updates", "https://www.sibaq.in/updates"],
    ["Results", "https://www.sibaq.in/result/soon"],
  ];
  if (!open) return null;
  return (
    <div className="navigation-panel" role="dialog" aria-modal="true" aria-label="SIBĀQ navigation">
      <button className="navigation-close" onClick={() => setOpen(false)} aria-label="Close menu">×</button>
      <div className="navigation-inner">
        <div className="navigation-kicker">DARUL HUDA ISLAMIC UNIVERSITY</div>
        <div className="navigation-title">SIBĀQ <span>’26</span></div>
        <nav>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<span>↗</span></a>)}</nav>
        <p>MAKE IT YOUR OWN</p>
      </div>
    </div>
  );
}

function FooterContent({ mobile = false, email, setEmail, onSubscribe, message }) {
  return (
    <div className={`footer-content ${mobile ? "mobile-footer" : "desktop-footer"}`}>
      <address>
        Darul Huda Islamic University, Hidaya Nagar,<br />
        Chemmad, Tirurangadi PO, Malappuram Dist.<br />
        Pin: 676306, Kerala, India.
      </address>
      <p className="copyright">© All rights reserved | Sibaq Committee 2026</p>
      <div className="footer-social">
        <a href="https://www.facebook.com/" aria-label="Facebook">f</a>
        <a href="https://www.instagram.com/" aria-label="Instagram">◎</a>
        <a href="tel:+914942464000" aria-label="Phone">⌕</a>
        <a href="https://www.youtube.com/" aria-label="YouTube">▶</a>
      </div>
      <form className="footer-subscribe" onSubmit={onSubscribe}>
        <input type="email" required placeholder="Enter your email" aria-label="Enter your email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <button type="submit">Subscribe</button>
      </form>
      {message && <p className="subscribe-message" role="status">{message}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribeMessage, setSubscribeMessage] = useState("");
  const [musicMessage, setMusicMessage] = useState("");
  const desktopStage = useRef(null);
  const mobileStage = useRef(null);

  useEffect(() => {
    const root = document.querySelector(".site");
    if (!root || !("IntersectionObserver" in window)) return;
    const targets = root.querySelectorAll(".scene-layer[data-loop]:not([data-loop='']), .scene-layer[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const layer = entry.target;
        if (entry.isIntersecting) {
          layer.classList.add("is-live", "is-visible");
          if (layer.hasAttribute("data-reveal")) observer.unobserve(layer);
        } else {
          layer.classList.remove("is-live");
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px 8% 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const esc = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const desktopLayers = useMemo(() => DESKTOP_LAYERS, []);
  const mobileLayers = useMemo(() => MOBILE_LAYERS, []);

  const onMusic = () => {
    setMusicMessage("The original theme audio was not included in the desktop capture. Send a mobile-mode HAR (with the play control pressed) and I'll wire in the original track.");
  };
  const onSubscribe = (event) => {
    event.preventDefault();
    setSubscribeMessage("The original newsletter endpoint was not included in the public asset capture. The design is ready; the authorised subscription endpoint still needs connecting.");
  };

  return (
    <main className="site" id="home">
      <FixedControls onMusic={onMusic} menuOpen={menuOpen} setMenuOpen={setMenuOpen} musicMessage={musicMessage} />
      <Navigation open={menuOpen} setOpen={setMenuOpen} />

      <div className="desktop-scene-board" ref={desktopStage}>
        {desktopLayers.map((layer, index) => (
          <PositionedImage key={layer[0]} layer={layer} artboardWidth={1512} artboardHeight={5376} index={index} />
        ))}
        {DESKTOP_VECTOR_GROUPS.map((group) => (
          <VectorOverlay key={group.id} id={group.id} z={group.z} />
        ))}
        <StageText />
        <div className="board-hero-word" aria-hidden="true"><span>MAKE IT</span><i className="word-space" /><span>own</span></div>
        <div className="board-theme-accent" aria-hidden="true">✦</div>
        <div className="board-footer-address">
          <FooterContent email={email} setEmail={setEmail} onSubscribe={onSubscribe} message={subscribeMessage} />
        </div>
      </div>

      <div className="mobile-scene-board" ref={mobileStage}>
        <Ropes mobile />
        {mobileLayers.map((layer, index) => (
          <PositionedImage key={layer[0]} layer={layer} artboardWidth={390} artboardHeight={4650} index={index} mobile />
        ))}
        <div className="mobile-footer-shade" aria-hidden="true" />
        <StageText mobile />
        <div className="mobile-hero-word" aria-hidden="true"><span>MAKE IT</span><i className="word-space" /><span>own</span></div>
        <div className="mobile-footer-address">
          <FooterContent mobile email={email} setEmail={setEmail} onSubscribe={onSubscribe} message={subscribeMessage} />
        </div>
      </div>
    </main>
  );
}
