'use client';

import Image from 'next/image';
import React, { useState, useRef, useCallback } from 'react';
import { Container } from 'react-bootstrap';
import { FaVideoSlash } from 'react-icons/fa6';

const MEDIA_ITEMS = [
  { type: 'video', src: '/assets/img/all-images/videos/event-highlight-1.mp4'  },
  { type: 'image', src: '/assets/img/all-images/channel-partner/event-photo-6.jpeg' },
  { type: 'video', src: '/assets/img/all-images/videos/event-highlight-8.mp4' },
  { type: 'video', src: '/assets/img/all-images/videos/event-highlight-4.mp4' },
  { type: 'image', src: '/assets/img/all-images/channel-partner/event-photo-1.jpeg' },
  { type: 'video', src: '/assets/img/all-images/videos/event-highlight-5.mp4' },
  { type: 'image', src: '/assets/img/all-images/channel-partner/event-photo-9.jpeg' },
  { type: 'video', src: '/assets/img/all-images/videos/event-highlight-6.mp4'},
  { type: 'image', src: '/assets/img/all-images/channel-partner/event-photo-2.jpeg' },
  { type: 'video', src: '/assets/img/all-images/videos/event-highlight-5.mp4' },
  // { type: 'image', src: '/assets/img/all-images/channel-partner/event-highlights.jpg', alt: 'Team collaboration' },
];

const ROW_HEIGHT = 8;
const ROW_GAP = 16;

function GalleryTile({ item }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const tileRef = useRef(null);
  const applySpanFromRatio = useCallback((naturalW, naturalH) => {
    const tileEl = tileRef.current;
    if (!tileEl || !naturalW || !naturalH) return;
    const columnWidth = tileEl.getBoundingClientRect().width;
    const renderedHeight = (naturalH / naturalW) * columnWidth;
    const span = Math.ceil((renderedHeight + ROW_GAP) / (ROW_HEIGHT + ROW_GAP));
    tileEl.style.gridRowEnd = `span ${span}`;
  }, []);

  const handleImageLoad = useCallback((e) => {
    const img = e.target;
    applySpanFromRatio(img.naturalWidth, img.naturalHeight);
  }, [applySpanFromRatio]);

  const handleVideoMeta = useCallback((e) => {
    const video = e.target;
    applySpanFromRatio(video.videoWidth, video.videoHeight);
  }, [applySpanFromRatio]);

  return (
    <div className="msc-gallery-tile" ref={tileRef}>
      {item.type === 'video' ? (
        videoFailed ? (
          <div className="msc-gallery-fallback">
            <FaVideoSlash />
            <span>Video unavailable</span>
          </div>
        ) : (
          <video
            className="msc-gallery-media"
            src={item.src}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onLoadedMetadata={handleVideoMeta}
            onError={() => setVideoFailed(true)}
          />
        )
      ) : (
        <Image
          className="msc-gallery-media"
          src={item.src}
          alt={item.alt}
          width={600}
          height={400}
          sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 25vw"
          onLoad={handleImageLoad}
        />
      )}
    </div>
  );
}

const Media_Gallery = () => {
  return (
    <div className="msc-gallery-wrap">
      <Container>
        <div className="msc-gallery-heading text-center">
          <span className="msc-gallery-eyebrow" data-aos="fade-up" data-aos-duration={800}>Gallery</span>
          <div className="space18" />
          <h2 className="text-anime-style-3">Moments From Our Global Partner Network</h2>
        </div>
      </Container>

      <div className="space40" />

      <Container>
        <div className="msc-gallery-grid" style={{ gridAutoRows: `${ROW_HEIGHT}px` }}>
          {MEDIA_ITEMS.map((item, i) => (
            <GalleryTile item={item} key={i} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Media_Gallery;