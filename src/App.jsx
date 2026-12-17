import { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";

const ASSET_BASE = import.meta.env.VITE_ASSET_BASE || (import.meta.env.BASE_URL + "assets/");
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

const MOBILE_LAYERS = [
  ["sky", -114, 0, 632, 842, "sky-ZED8Sk8b.webp"],
  ["clouds", -28, 0, 457, 434, "clouds-T_nHbXaT.webp", "drift"],
  ["river", -446, 1302, 1290, 3180, "river-2-DBJtnOXW.webp", "shimmer"],
  ["gem-1", 87, 3893, 74, 75, "gem-1-BuiPWWdR.webp", "roam"],
  ["gem-2", 302.227, 2637.13, 57, 59, "gem-1-BuiPWWdR.webp", "roam", [0.831, 0.5563, -0.5563, 0.831, 1518.0473, 277.5587]],
  ["hills", 3, 678, 400, 164, "hills-HKUNKBJw.webp"],
  ["coral", 0, 0, 456, 91, "coral-bushes-DutwcLm_.webp", null, [-1, 0, 0, 1, 438, 751]],
  ["rider", 67, 527, 271, 214, "rider-yJ1F2EJV.webp", "swing"],
  ["hand", 0, 0, 243, 168, "hand-CQJYcuh_.webp", "sway"],
  ["star-1", 272, 109, 113, 100, "star-1-Cxn6Led9.webp", "twinkle"],
  ["star-2", 17, 515, 78, 68, "star-1-Cxn6Led9.webp", "twinkle"],
  ["horizon", -66, 817, 534, 231, "horizon-m-B7yNzSw1.webp"],
  ["sun", 85, 859, 230, 230, "sun-m-D3GNaFp6.webp", "breathe"],
  ["intro-ground", -166, 1030, 748, 474, "intro-ground-m-D7JJNGsq.webp"],
  ["mountains", 0, 968, 402, 96.2, "mountains-B8xGV3cT.webp"],
  ["camel-grass", -8, 1031.6, 417, 50.9, "camel-grass-BMn6LvvU.webp", "wave"],
  ["camel", -41, 568, 485, 641, "camel-body-m-CADWuEZI.webp", "breathe"],
  ["puddle", 335, 1115.03, 183.1, 32.5612, "puddle-CT3uQdFf.webp", "float", [0.9998, -0.022, 0.022, 0.9998, -24.4479, 7.6393]],
  ["puddle-2", -120, 1422.03, 183.1, 32.5612, "puddle-CT3uQdFf.webp", "float", [0.9998, -0.022, 0.022, 0.9998, -31.3115, -2.2957]],
  ["light-rays", -544, 2338, 948, 1262, "light-rays-CBomL6ze.webp", "twinkle"],
  ["goldfish", 32, 3483, 334, 394, "goldfish-m-AJhUc1hc.webp", "swim"],
  ["fish-small", 25, 2482, 233, 196, "fish-small-DWPcevhz.webp", "swim"],
  ["bubble-1", 1, 2695, 398, 398, "bubble-1-2-DNpzLqRZ.webp", "float"],
  ["bubble-2", 135, 2978, 257, 257, "bubble-1-2-DNpzLqRZ.webp", "float"],
  ["bubble-3", 42, 3160, 200, 200, "bubble-1-2-DNpzLqRZ.webp", "float"],
  ["bubble-4", 199, 3273, 147, 147, "bubble-1-2-DNpzLqRZ.webp", "float"],
  ["saturn", 315, 2308, 176, 98, "saturn-D_XBcTcu.webp", "orbit"],
  ["saturn-2", 0, 0, 79, 44, "saturn-D_XBcTcu.webp", "orbit", [-1, 0, 0, 1, 126, 3398]],
  ["lilypads", -1, 4030, 410, 125, "lilypads-BmmKS666.webp", "wave"],
  ["moon", 186, 3766, 119, 119, "moon-BxSHmMhP.webp", "orbit"],
  ["footer-block", 87, 4204, 244, 152, "footer-block-DGRQr9yv.webp"],
  ["lily-leaf-1", 236, 1672, 321, 214, "lily-leaf-1-Nwj-lhVX.webp", "sway"],
  ["hand-green", 33.0781, 1066, 75.7894, 125.817, "hand-green-B-ZVE9qH.webp", "sway", [0.7218, 0.6921, -0.6921, 0.7218, 746.984, 273.6689]],
  ["hand-green-2", 332, 1412.77, 75.7894, 125.817, "hand-green-B-ZVE9qH.webp", "sway", [0.7425, -0.6699, 0.6699, 0.7425, -860.8861, 586.2316]],
  ["eye-1", 263.402, 1118, 69.2854, 36.7163, "eye-body-_b8uR8JW.webp", "blink", [0.931, 0.365, -0.365, 0.931, 426.259, -19.0058]],
  ["eye-2", 217.3, 1496.22, 62.8416, 33.3016, "eye-body-_b8uR8JW.webp", "blink", [-0.9436, -0.331, 0.331, -0.9436, -72.8595, 2980.033]],
  ["eye-3", 356.07, 2214.89, 95.0527, 50.3712, "eye-body-_b8uR8JW.webp", "blink", [-0.7125, 0.7016, -0.7016, -0.7125, 2163.8428, 3543.2277]],
  ["rock-2", 18, 1974, 286, 264, "rock-2-Cmh_L0vf.webp", "reveal"],
  ["grass-1", -54, 1353, 184, 233, "grass-1-m-Culefpg9.webp", "sway"],
  ["bank", -36, 1478, 207, 98, "bank-4ekYV7Ym.webp", "sway"],
  ["rock-1", 18, 1704, 206, 204, "rock-1-BxFhrBNl.webp", "reveal"],
  ["rock-3", 153, 1852, 246, 203, "rock-3-Cw3H2M3g.webp", "reveal"],
  ["rock-4", 162, 1544, 240, 196, "rock-4-CRtpbJ1Q.webp", "reveal"],
  ["grass-1-2", 295, 1514.78, 184, 233, "grass-1-m-Culefpg9.webp", "sway", [0.9419, -0.3358, 0.3358, 0.9419, -491.5104, 187.0056]],
  ["lily-leaf-2", -161, 2206, 321, 214, "lily-leaf-1-Nwj-lhVX.webp", "sway"],
];

function AKECStageText({ mobile = false }) {
  return (
    <>
      <div className={mobile ? "akec-mobile-brand" : "akec-desktop-brand"}>
        <img className="feliz-dia-lockup" src={asset("akec-brand/feliz-dia-lockup.webp")} alt="Feliz-Dia — Intra Campus Fest 2K26" />
        <p>AJMEER KHAJA EDUCATIONAL COMPLEX</p>
        <strong>PROPAGATING POTENTIALS</strong>
      </div>
      <div className={mobile ? "akec-mobile-theme" : "akec-desktop-theme"}>
        <span className="akec-eyebrow">A CELEBRATION OF TALENT, CREATIVITY & COMMUNITY</span>
        <h1>Propagating Potentials</h1>
        <p>Feliz-Dia brings the Ajmeer Khaja Educational Complex community together to discover talents, share ideas, celebrate creativity and turn potential into possibility.</p>
      </div>
      <div className={mobile ? "akec-mobile-identity" : "akec-desktop-identity"}>
        <img src={asset("akec-brand/akec-emblem-white.webp")} alt="Ajmeer Khaja Educational Complex emblem" />
        <div>
          <span>HOSTED BY</span>
          <strong>Ajmeer Khaja Educational Complex</strong>
          <p>Ajmeer Nagar · Pallur · Desamangalam · Thrissur</p>
        </div>
      </div>
    </>
  );
}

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
  coral: { duration: 5.5, amp: 1.5 }, "lily-leaf-1": { duration: 7, amp: 1.2 },
  "lily-leaf-2": { duration: 8, amp: 1.2 }, "hand-green-2": { duration: 5.5, amp: 2 },
  "eye-3": { duration: 5.8, amp: 0.1 }, "grass-1-2": { duration: 5.5, amp: 1.5 },
  "saturn-2": { duration: 8, amp: 1.5 },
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
  if (mobile && id === "moon") motion = { duration: 40, amp: 5 };
  if (mobile && (id === "saturn" || id === "saturn-2")) motion = { duration: 9, amp: 1.2 };
  const effectiveLoop = mobile && (id === "saturn" || id === "saturn-2") ? "sway" : loop;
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

function Ropes({ mobile = false }) {
  return (
    <svg className={`swing-ropes ${mobile ? "mobile-ropes" : ""}`} viewBox={mobile ? "0 0 402 1000" : "0 0 1512 1300"} preserveAspectRatio="none" aria-hidden="true">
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

function FixedControls({ menuOpen, setMenuOpen }) {
  return (
    <>
      <button className="menu-orb" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
        <img src={asset("menu-orb-Dy6IwZ5C.webp")} alt="" />
      </button>
      <a className="fest-portal-float" href="https://feliz-dia-fest.vercel.app/" target="_blank" rel="noreferrer">
        <span>OPEN FEST PORTAL</span><b>↗</b>
      </a>
    </>
  );
}

function Navigation({ open, setOpen }) {
  if (!open) return null;
  const links = [
    ["Home", "#home"], ["About the Fest", "#about"], ["Theme", "#theme"],
    ["Contact", "#contact"], ["AKEC Official Website", "https://akec.vercel.app/"],
    ["Feliz-Dia Fest Portal", "https://feliz-dia-fest.vercel.app/"],
  ];
  return (
    <div className="navigation-panel" role="dialog" aria-modal="true" aria-label="Feliz-Dia navigation">
      <button className="navigation-close" onClick={() => setOpen(false)} aria-label="Close menu">×</button>
      <div className="navigation-inner">
        <img className="menu-akec-emblem" src={asset("akec-brand/akec-emblem-white.webp")} alt="" />
        <div className="navigation-kicker">AJMEER KHAJA EDUCATIONAL COMPLEX PRESENTS</div>
        <div className="navigation-title">FELIZ-DIA <span>2K26</span></div>
        <p className="navigation-motto">PROPAGATING POTENTIALS</p>
        <nav>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<span>↗</span></a>)}</nav>
      </div>
    </div>
  );
}

function FooterContent() {
  return (
    <div className="akec-footer-content">
      <div className="akec-footer-brand">
        <img src={asset("akec-brand/akec-emblem-white.webp")} alt="" />
        <div>
          <span>HOST INSTITUTION</span>
          <strong>Ajmeer Khaja Educational Complex</strong>
          <small>Feliz-Dia · Intra Campus Fest 2K26</small>
        </div>
      </div>
      <address>
        Ajmeer Nagar, Pallur,<br />
        Desamangalam, Thrissur 679532, Kerala, India.
      </address>
      <div className="akec-footer-links">
        <a href="tel:+919605977090">+91 96059 77090</a>
        <a href="mailto:office.ajmeerkhajacomplex@gmail.com">office.ajmeerkhajacomplex@gmail.com</a>
        <a href="https://akec.vercel.app/" target="_blank" rel="noreferrer">AKEC Official Website ↗</a>
        <a href="https://feliz-dia-fest.vercel.app/" target="_blank" rel="noreferrer">Feliz-Dia Fest Portal ↗</a>
        <a href="https://www.youtube.com/results?search_query=Khaja+Hazrath+Ajmeer+Khaja" target="_blank" rel="noreferrer">Khaja Hazrath on YouTube ↗</a>
      </div>
      <p className="akec-copyright">© Ajmeer Khaja Educational Complex · Feliz-Dia 2K26</p>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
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

  const desktopLayers = useMemo(() => DESKTOP_LAYERS.filter((layer) => !["word-your", "footer-your"].includes(layer[0])), []);
  const mobileLayers = useMemo(() => MOBILE_LAYERS, []);

  return (
    <main className="site" id="home">
      <FixedControls menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Navigation open={menuOpen} setOpen={setMenuOpen} />

      <div className="desktop-scene-board" ref={desktopStage}>
        {desktopLayers.map((layer, index) => (
          <PositionedImage key={layer[0]} layer={layer} artboardWidth={1512} artboardHeight={5376} index={index} />
        ))}
        <div className="desktop-footer-shade" aria-hidden="true" />
        <AKECStageText />
        <div className="akec-desktop-footer">
          <FooterContent />
        </div>
      </div>

      <div className="mobile-scene-board" ref={mobileStage}>
        <Ropes mobile />
        {mobileLayers.map((layer, index) => (
          <PositionedImage key={layer[0]} layer={layer} artboardWidth={402} artboardHeight={4720} index={index} mobile />
        ))}
        <div className="mobile-footer-shade" aria-hidden="true" />
        <AKECStageText mobile />
        <div className="mobile-footer-address">
          <FooterContent />
        </div>
      </div>
    </main>
  );
}
