import { useState } from "react";
import "./styles.css";

const ASSET_BASE = import.meta.env.VITE_ASSET_BASE || "https://www.sibaq.in/assets/";
const asset = (filename) => ASSET_BASE + filename;

function MenuButton({ onClick }) {
  return (
    <button className="menu-orb" type="button" onClick={onClick} aria-label="Open menu">
      <img src={asset("menu-orb-Dy6IwZ5C.webp")} alt="" />
    </button>
  );
}

function FloatingControls({ onMusicClick, musicLabel }) {
  return (
    <>
      <button className="music-control" onClick={onMusicClick} type="button" aria-label="Play the theme song">
        <img src={asset("play-button-CmNZ_6qT.svg")} alt="" />
      </button>
      <div className="make-own-mark" aria-hidden="true">
        <span>MAKE IT</span>
        <img className="your-word" src={asset("your-CLcp4ATq.webp")} alt="" />
        <span>own</span>
        <img className="pencil" src={asset("pencil-CGVT4ynv.webp")} alt="" />
      </div>
      <span className="sr-only" aria-live="polite">{musicLabel}</span>
    </>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicLabel, setMusicLabel] = useState("");
  const [email, setEmail] = useState("");
  const [subscribeMessage, setSubscribeMessage] = useState("");

  const handleMusic = () => {
    setMusicLabel("The original theme-song audio was not included in the desktop HAR. Add an authorised file at public/assets/theme-song.mp3 before enabling playback.");
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    setSubscribeMessage(
      email.trim()
        ? "The visual form is ready; connect an authorised newsletter endpoint to receive subscriptions."
        : "Please enter an email address."
    );
  };

  const nav = [
    ["Home", "#home"],
    ["Theme", "#theme"],
    ["Statistics", "#statistics"],
    ["Countdown", "#countdown"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
  ];

  return (
    <main className="site">
      <MenuButton onClick={() => setMenuOpen(true)} />

      {menuOpen && (
        <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation">
          <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button>
          <div className="menu-panel">
            <p className="menu-kicker">DARUL HUDA</p>
            <h2>SIBĀQ <span>’26</span></h2>
            <nav>
              {nav.map(([label, href]) => (
                <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}<span>↗</span></a>
              ))}
              <a href="/downloads">Downloads <span>↗</span></a>
              <a href="/updates">Updates <span>↗</span></a>
              <a href="/result/soon">Results <span>↗</span></a>
            </nav>
            <small>Make it your own.</small>
          </div>
        </div>
      )}

      <FloatingControls onMusicClick={handleMusic} musicLabel={musicLabel} />

      <section className="scene hero" id="home" aria-label="Make it your own">
        <img className="hero-sky" src={asset("sky-ZED8Sk8b.webp")} alt="" />
        <img className="hero-cloud hero-cloud-one" src={asset("cloud-full-a-B6StOGPp.webp")} alt="" />
        <img className="hero-cloud hero-cloud-two" src={asset("cloud-full-d-GpOiwpAG.webp")} alt="" />
        <img className="hero-trees" src={asset("trees-far-Cc2iPGRA.webp")} alt="" />
        <img className="hero-hand" src={asset("hand-CQJYcuh_.webp")} alt="" />
        <img className="hero-hills" src={asset("hills-HKUNKBJw.webp")} alt="" />
        <img className="hero-coral" src={asset("coral-bushes-DutwcLm_.webp")} alt="" />
        <img className="hero-rider" src={asset("rider-yJ1F2EJV.webp")} alt="Illustration of a rider on a bicycle" />
        <img className="hero-star" src={asset("star-1-Cxn6Led9.webp")} alt="" />
        <div className="hero-wordmark">
          <span>MAKE IT</span>
          <em>your</em>
          <span>own</span>
        </div>
        <div className="hero-bottom"></div>
      </section>

      <section className="scene brand" aria-label="Darul Huda SIBĀQ">
        <div className="brand-sun"></div>
        <img className="brand-mountains" src={asset("mountains-B8xGV3cT.webp")} alt="" />
        <img className="brand-ground" src={asset("intro-ground-CJhezMZS.webp")} alt="" />
        <img className="brand-camel" src={asset("camel-body-jRT5zr_b.webp")} alt="Illustration of a decorated camel" />
        <img className="brand-grass" src={asset("camel-grass-BMn6LvvU.webp")} alt="" />
        <div className="brand-title">
          <span>DARUL HUDA</span>
          <strong>SIBĀQ</strong>
        </div>
        <div className="brand-footnote">NATIONAL ARTS FEST ’26</div>
        <div className="brand-floating">✦</div>
      </section>

      <section className="scene theme" id="theme" aria-label="The SIBĀQ 2026 theme">
        <div className="theme-bg"></div>
        <img className="theme-hand" src={asset("hand-green-B-ZVE9qH.webp")} alt="" />
        <img className="theme-eye" src={asset("eye-body-_b8uR8JW.webp")} alt="" />
        <img className="theme-puddle" src={asset("puddle-CT3uQdFf.webp")} alt="" />
        <img className="theme-grass" src={asset("grass-1-CtpHmDt7.webp")} alt="" />
        <div className="theme-copy">
          <p>
            Darul Huda Islamic University presents SIBĀQ 2026 under the theme
            “Make it Your Own,” inspiring young minds to reclaim their intellect,
            identity, and creativity in a world shaped by algorithms, trends, and
            artificial intelligence.
          </p>
          <p className="theme-muted">
            Rooted in Islamic values, the theme encourages independent choice,
            authentic knowledge, taqwa, empathy, and originality, drawing
            inspiration from Muslim artists and scholars who transformed learning
            into distinctive and meaningful creative expressions.
          </p>
        </div>
      </section>

      <section className="scene statistics" id="statistics" aria-label="SIBĀQ by the numbers">
        <img className="stats-water" src={asset("river-BcFcV8e4.webp")} alt="" />
        <img className="stats-bank" src={asset("bank-4ekYV7Ym.webp")} alt="" />
        <img className="stats-rock stats-rock-one" src={asset("rock-1-BxFhrBNl.webp")} alt="" />
        <img className="stats-rock stats-rock-two" src={asset("rock-4-CRtpbJ1Q.webp")} alt="" />
        <img className="stats-rock stats-rock-three" src={asset("rock-2-Cmh_L0vf.webp")} alt="" />
        <div className="stat stat-institutions"><strong>40+</strong><span>Institutions</span></div>
        <div className="stat stat-candidates"><strong>5k+</strong><span>Candidates</span></div>
        <div className="stat stat-states"><strong>20+</strong><span>States</span></div>
        <div className="stat stat-programs"><strong>520+</strong><span>Programs</span></div>
      </section>

      <section className="scene countdown" id="countdown" aria-label="Countdown">
        <img className="countdown-water" src={asset("river-BcFcV8e4.webp")} alt="" />
        <img className="count-fish" src={asset("fish-small-DWPcevhz.webp")} alt="" />
        <img className="count-goldfish" src={asset("goldfish-BLsIpqgP.webp")} alt="" />
        <img className="count-gem" src={asset("gem-1-BuiPWWdR.webp")} alt="" />
        <img className="count-moon" src={asset("moon-BxSHmMhP.webp")} alt="" />
        <img className="bubble bubble-a" src={asset("bubble-4-B9_Q3PRD.webp")} alt="" />
        <img className="bubble bubble-b" src={asset("bubble-3-DysyKqYL.webp")} alt="" />
        <img className="bubble bubble-c" src={asset("bubble-1-CQYI0fIG.webp")} alt="" />
        <div className="countdown-items">
          <div className="count-item days"><strong>00</strong><span>Days</span></div>
          <div className="count-item hours"><strong>00</strong><span>Hours</span></div>
          <div className="count-item minutes"><strong>00</strong><span>Minutes</span></div>
          <div className="count-item seconds"><strong>00</strong><span>Seconds</span></div>
        </div>
      </section>

      <section className="scene gallery-scene" id="gallery" aria-label="Underwater illustration">
        <img className="gallery-water" src={asset("river-BcFcV8e4.webp")} alt="" />
        <div className="sea-depth"></div>
        <img className="gallery-fish" src={asset("goldfish-BLsIpqgP.webp")} alt="" />
        <img className="gallery-moon" src={asset("moon-BxSHmMhP.webp")} alt="" />
        <img className="gallery-gem" src={asset("gem-1-BuiPWWdR.webp")} alt="" />
        <img className="gallery-lilypads" src={asset("lilypads-BmmKS666.webp")} alt="" />
        <img className="gallery-sand" src={asset("sand-DWEr0zjL.webp")} alt="" />
        <div className="sea-motes"></div>
      </section>

      <footer className="scene footer" id="contact">
        <img className="footer-water" src={asset("river-BcFcV8e4.webp")} alt="" />
        <img className="footer-lilypads" src={asset("lilypads-BmmKS666.webp")} alt="" />
        <div className="footer-content">
          <div className="footer-brand">
            <img src={asset("footer-logo-DEGXzK5L.webp")} alt="Darul Huda SIBĀQ National Arts Fest 2026" />
          </div>
          <address>
            Darul Huda Islamic University, Hidaya Nagar,<br />
            Chemmad, Tirurangadi PO, Malappuram Dist.<br />
            Pin: 676306, Kerala, India.
          </address>
          <p className="copyright">© All rights reserved | Sibaq Committee 2026</p>
          <div className="social-links" aria-label="Social links">
            <a href="https://www.facebook.com/" aria-label="Facebook">f</a>
            <a href="https://www.instagram.com/" aria-label="Instagram">◎</a>
            <a href="tel:+914942464000" aria-label="Phone">⌕</a>
            <a href="https://www.youtube.com/" aria-label="YouTube">▶</a>
          </div>
          <form className="subscribe" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-label="Email address"
            />
            <button type="submit">Subscribe</button>
          </form>
          {subscribeMessage && <p className="form-note" role="status">{subscribeMessage}</p>}
        </div>
        <div className="footer-bottom-art">
          <img src={asset("tagline-glyphs-BV0nP_Jm.webp")} alt="" />
        </div>
      </footer>

      <div className="music-notice" role="status">{musicLabel}</div>
    </main>
  );
}
