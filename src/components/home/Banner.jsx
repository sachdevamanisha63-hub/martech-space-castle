import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa6';

function SplitChars({ text, startDelay = 0, step = 0.02 }) {
  return (
    <>
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="mkt-char"
          style={{ '--char-delay': `${startDelay + i * step}s` }}
        >
          <span className="mkt-char-inner">
            {char === ' ' ? '\u00A0' : char}
          </span>
        </span>
      ))}
    </>
  );
}

const Banner = () => {
  return (
    <div className="mkt-banner-wrap">

      <div className="mkt-video-layer">
        <div className="mkt-video-zoom">
          <video className="mkt-banner-video" autoPlay muted loop playsInline>
            <source src="/assets/img/all-images/bg/bannervdio.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="mkt-banner-overlay" />
      </div>

      <div className="mkt-robot-stage">
        <div className="mkt-robot-glow" />
        <img
          className="mkt-robot-img"
          src="/assets/img/all-images/bg/robot1.png"
          alt="Brand Robot"
        />
      </div>

      <div className="mkt-banner-content-outer">
        <div className="mkt-banner-content">
          <h1 className="mkt-banner-heading">
            <span className="mkt-line"><SplitChars text="Boost Your" startDelay={0.3} /></span>
            <span className="mkt-line"><SplitChars text="Brand Reality" startDelay={0.55} /></span>
          </h1>

          <Link href="/contact/" className="mkt-banner-cta">
            <span className="mkt-banner-cta-label">Let's Talk</span>
            <span className="mkt-banner-cta-icon"><FaArrowRight /></span>
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Banner;