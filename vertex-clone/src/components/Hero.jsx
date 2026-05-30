import React, { useState, useEffect} from "react";
import { PiMagicWandFill } from "react-icons/pi";
import { IoRadioOutline } from "react-icons/io5";
const Hero = () => {
    const [activeCard, setActiveCard] = useState(0);

    useEffect(() => {

  const interval = setInterval(() => {

    setActiveCard((prev) => (prev + 1) % 6);

  }, 2000);

  return () => clearInterval(interval);

}, []);
  return (
    <>
    <section className="hero-section">

      {/* IMMUNE BADGE */}

      <div className="immune-badge">

        <div className="badge-icon">

          <PiMagicWandFill className="wand-icon" />

          <span className="star star1">✦</span>
          <span className="star star2">✦</span>
          <span className="star star3">✦</span>

        </div>

        <p>
          The Immune System for Digital Information
        </p>

      </div>

      {/* HERO TITLE */}

      <h1 className="hero-title">
  Restore <span className="blue-text">Trust</span>,{" "}
  <span className="green-text">Truth</span>,
  <br />
  and <span className="purple-text">Human</span>{" "}
  <span className="gold-text">Dignity</span>
</h1>

      {/* DESCRIPTION */}

      <p className="hero-description">

        Combat digital toxicity with AI-powered content
        verification across 6 proprietary truth indices.
        Empowering publishers to create responsibly and
        protecting users from misinformation through
        voice-first verification.

      </p>

      {/* HERO BUTTONS */}

<div className="hero-buttons">

  <button className="primary-btn">
    START VERIFYING CONTENT
    <span>›</span>
  </button>

  <button className="secondary-btn">

    <div className="play-icon">
      ▶
    </div>

    WATCH DEMO

  </button>

</div>

<div className="stats-cards">

  <div className="stat-card">
    <div className="stat-icon">🛡️</div>
    <h3>99.9%</h3>
    <p>Accuracy Rate</p>
  </div>

  <div className="stat-card">
    <div className="stat-icon">⚡</div>
    <h3>&lt;2s</h3>
    <p>Real-time Analysis</p>
  </div>

  <div className="stat-card">
    <div className="stat-icon">🔒</div>
    <h3>GDPR</h3>
    <p>HIPAA Compliant</p>
  </div>

  <div className="stat-card">
    <div className="stat-icon">👥</div>
    <h3>250+</h3>
    <p>Languages Supported</p>
  </div>

</div>

    </section>

    <section className="truth-section">

  <h2 className="truth-title">
    6 Proprietary Truth Indices
  </h2>

  <p className="truth-subtitle">
    Multi-dimensional content verification for comprehensive analysis
  </p>

  <div className="truth-grid">

    <div className={`truth-card ${activeCard === 0 ? "active" : ""}`}>
      <div className="truth-icon">🎯</div>
      <h3>ACCY</h3>
      <h4>Accuracy Index</h4>
      <p>Verifies factual correctness against verified knowledge bases.</p>
    </div>

    <div className={`truth-card ${activeCard === 1 ? "active" : ""}`}>
      <div className="truth-icon">🏆</div>
      <h3>CREDI</h3>
      <h4>Credibility Index</h4>
      <p>Evaluates source trustworthiness and historical performance.</p>
    </div>

    <div className={`truth-card ${activeCard === 2 ? "active" : ""}`}>
      <div className="truth-icon">👁️</div>
      <h3>CLARIE</h3>
      <h4>Clarity Index</h4>
      <p>Measures transparency and readability of content.</p>
    </div>

    <div className={`truth-card ${activeCard === 3 ? "active" : ""}`}>
      <div className="truth-icon">⚡</div>
      <h3>PROXIE</h3>
      <h4>Proximity Index</h4>
      <p>Assesses freshness and temporal relevance.</p>
    </div>

    <div className={`truth-card ${activeCard === 4 ? "active" : ""}`}>
      <div className="truth-icon">📈</div>
      <h3>IMPAX</h3>
      <h4>Impact Index</h4>
      <p>Predicts societal and emotional influence potential.</p>
    </div>

    <div className={`truth-card ${activeCard === 5 ? "active" : ""}`}>
      <div className="truth-icon">✓</div>
      <h3>ZARIE</h3>
      <h4>Bias Neutrality Index</h4>
      <p>Detects ideological slant and lack of neutrality.</p>
    </div>

  </div>

</section>

<section className="audience-section">

  <div className="audience-card publisher-card">

    <div className="audience-icon">👥</div>

    <h2>For Publishers</h2>

    <p>
      Build credibility and trust through pre-publication analysis...
    </p>

    <ul className="feature-list">
      <li>Pre-publication content analysis</li>
      <li>Real-time improvement recommendations</li>
      <li>Publisher credibility building</li>
      <li>Compliance verification (GDPR, HIPAA)</li>
      <li>Transparent reputation dashboards</li>
    </ul>

    <button className="publisher-btn">
  PUBLISH WITH VERTEX
  <span>›</span>
</button>

  </div>

  <div className="audience-card subscriber-card">

    <div className="audience-icon">🛡️</div>

    <h2>For Subscribers</h2>

    <p>
      Navigate digital content safely with voice-first verification...
    </p>

    <ul className="feature-list">
      <li>Voice-first conversational interface</li>
      <li>Real-time content verification</li>
      <li>Personalized toxicity filters</li>
      <li>Multi-channel news access</li>
      <li>Protected browsing experience</li>
    </ul>

    <button className="subscriber-btn">
  SUBSCRIBE TO VERTEX
  <span>›</span>
</button>

  </div>

</section>

<section className="voice-section">

  <div className="voice-left">

    <div className="voice-badge">
  <IoRadioOutline className="voice-badge-icon" />
  <span>Revolutionary Voice Interface</span>
</div>
    <h2 className="voice-title">
      Verify Content with Your
      <br />
      <span>Voice</span>
    </h2>

    <p className="voice-description">
      "Hey VerTex, is this article trustworthy?"
      Our voice-first conversational interface makes
      content verification as natural as talking to a
      trusted friend.
    </p>

    <div className="voice-stats">

      <div className="voice-stat-card">
        <h3>250+</h3>
        <p>Languages</p>
      </div>

      <div className="voice-stat-card">
        <h3>&lt;0.5s</h3>
        <p>Response Time</p>
      </div>

      <div className="voice-stat-card">
        <h3>99%</h3>
        <p>Voice Accuracy</p>
      </div>

      <div className="voice-stat-card">
        <h3>Always On</h3>
        <p>Mode</p>
      </div>

      <div className="voice-action">
  <button className="voice-btn">
    <span className="voice-btn-icon">📻</span>
    TRY VOICE VERIFICATION
  </button>
</div>

    </div>

  </div>

  <div className="voice-demo">

    <div className="chat-message user">
      <p>
        "Hey VerTex, verify this article about climate change"
      </p>
    </div>

    <div className="chat-message bot">
      <p>
        Analyzing...
        This article has a credibility score of 87/100.
        Sources verified, recent data, and balanced perspective.
      </p>

      <div className="score-tags">
        <span>ACCY 89</span>
        <span>CREDI 85</span>
        <span>CLARIE 82</span>
      </div>

    </div>

  </div>

</section>

<section className="mission-section">

  <div className="mission-icon">
  <PiMagicWandFill />
</div>

  <h2 className="mission-title">
    Our Mission
  </h2>

  <p className="mission-text">
    "To restore trust, truth, and human dignity in digital information
    by providing transparent, accessible, and ethical content
    verification that empowers everyone to navigate the digital world
    safely and confidently."
  </p>

</section>

<section className="cta-section">

  <h2 className="cta-title">
    Ready to Experience Truth?
  </h2>

  <p className="cta-subtitle">
    Join thousands protecting themselves from digital toxicity
  </p>

  <div className="cta-buttons">

    <button className="cta-primary">
      GET STARTED FREE
    </button>

    <button className="cta-secondary">
      SCHEDULE DEMO
    </button>

  </div>

</section>

<section className="newsletter-section">

  <div className="newsletter-left">

    <h2>Stay Updated</h2>

    <p>
      Get the latest product updates and company news
      delivered to your inbox.
    </p>

  </div>

  <div className="newsletter-right">

    <input
      type="email"
      placeholder="Enter your email"
    />

    <button>
      Subscribe →
    </button>

  </div>

</section>

<footer className="footer">

  <div className="footer-top">

    {/* COLUMN 1 */}

    <div className="footer-brand">

      <h2 className="footer-logo">
        Ver<span>Tex</span>
      </h2>

      <p>
        Complete suite of enterprise and consumer products —
        unified design, consistent experience, built for scale.
      </p>

    </div>

    {/* FEATURES */}

    <div className="footer-column">
      <h3>Features</h3>

      <a href="#">Truth Indices</a>
      <a href="#">Voice Verification</a>
      <a href="#">Shorts Feed</a>
      <a href="#">Podcast Insights</a>
      <a href="#">Safety Dashboard</a>
      <a href="#">Real-time Analysis</a>
    </div>

    {/* RESOURCES */}

    <div className="footer-column">
      <h3>Resources</h3>

      <a href="#">Truth Index Guide</a>
      <a href="#">Verification API</a>
      <a href="#">Publisher Handbook</a>
      <a href="#">Community Standards</a>
      <a href="#">Transparency Reports</a>
      <a href="#">Help Center</a>
    </div>

    {/* EXPLORE */}

    <div className="footer-column">
      <h3>Explore</h3>

      <a href="#">Buzz Partners</a>
      <a href="#">Uncut Feed</a>
      <a href="#">Epaper</a>
      <a href="#">Top Creators</a>
      <a href="#">Pricing Plans</a>
      <a href="#">About VerTex</a>
    </div>

    {/* LEGAL */}

    <div className="footer-column">
      <h3>Legal & Compliance</h3>

      <a href="#">Terms of Service</a>
      <a href="#">Privacy Policy</a>
      <a href="#">Cookie Policy</a>
      <a href="#">GDPR Compliance</a>
      <a href="#">Trademark Policy</a>
    </div>

    {/* SECURITY */}

    <div className="footer-column">
      <h3>Security & Safety</h3>

      <a href="#">Security Policy</a>
      <a href="#">IPR Complaints</a>
      <a href="#">Anti Spam Policy</a>
      <a href="#">Compliance</a>
      <a href="#">Abuse Policy</a>
      <a href="#">Child Safety Standards</a>
    </div>

  </div>

  <div className="footer-bottom">

    <p>
      © 2026 SequSpace Pvt. Ltd. All Rights Reserved.
    </p>

    <div className="footer-links">
      <a href="#">Sitemap</a>
      <a href="#">Accessibility</a>
      <a href="#">Status</a>
    </div>

  </div>

</footer>

 </>
  );
};

export default Hero;