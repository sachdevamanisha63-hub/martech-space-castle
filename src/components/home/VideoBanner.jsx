import { useEffect, useRef, useState } from "react";

export default function VideoBanner({
  videoSrc = "/assets/img/all-images/bg/herobannervideo.mp4",
  videoSrcWebm,
  posterSrc,
  headline = "We’re Heading to Asia’s Biggest Business Event",
  dateLabel = "26-27\nAUGUST",
  yearLabel = "2026",
  location = "Sands Expo & Convention Centre",
}) {
  const videoRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return; 
    const tryPlay = () => video.play().catch(() => {});
    tryPlay();
  }, []);

  return (
    <section className="video-banner-hero" aria-label="Event highlight">
      <div className="video-banner-media-layer">
        <video
          ref={videoRef}
          className={`video-banner-video ${loaded ? "video-banner-video--loaded" : ""}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={posterSrc}
          onCanPlay={() => setLoaded(true)}
        >
          {videoSrcWebm && <source src={videoSrcWebm} type="video/webm" />}
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      <div className="video-banner-content">
        <h1 className="video-banner-headline">
          {headline.split("\n").map((line, i) => (
            <span className="video-banner-headline-line" key={i}>
              {line}
            </span>
          ))}
        </h1>

        <div className="video-banner-meta">
          <div className="video-banner-date-block">
            <span className="video-banner-date-small">
              {dateLabel.split("\n").map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </span>
            <span className="video-banner-date-divider" aria-hidden="true" />
            <span className="video-banner-date-year">{yearLabel}</span>
          </div>

          <div className="video-banner-location-pill">
            <PinIcon />
            <span>{location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2C7.6 2 4 5.6 4 10c0 5.7 7 11.5 7.3 11.7a1 1 0 0 0 1.4 0C13 21.5 20 15.7 20 10c0-4.4-3.6-8-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"
        fill="currentColor"
      />
    </svg>
  );
}