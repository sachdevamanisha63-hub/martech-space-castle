import img11 from 'public/assets/img/all-images/about/Application Solution 480 X 570-1.png';
import img12 from 'public/assets/img/all-images/about/Just-Talk-it-Out-251-X-300-2.png';
import check1 from 'public/assets/img/icons/check1.svg';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React, { useRef, useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight, FaVolumeHigh, FaVolumeXmark } from 'react-icons/fa6';

const Solution = () => {
  const mainVideoRef = useRef(null);
  const containerRef = useRef(null); 
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const containerElement = containerRef.current;
    const mainVideo = mainVideoRef.current;

    if (!containerElement || !mainVideo) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            mainVideo.play().catch(() => {});
          } else {
            mainVideo.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(containerElement);

    return () => {
      if (containerElement) {
        observer.unobserve(containerElement);
      }
    };
  }, []);

  const toggleMute = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (mainVideoRef.current) {
      const newMutedState = !mainVideoRef.current.muted;
      mainVideoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  return (
    <>
      <div className="about6-section-area sp5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} md={12}>
              <div className="about6-header heading7">
                <h5 data-aos="fade-left" data-aos-duration={800}>
                  <span>
                    <Image src={logo} alt="Logo" />
                  </span>
                  Application Solution
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">What Your Brand Needs & What It Doesn’t?</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={900}>
                  You absolutely, DO NOT need all of them!
                  <br /> <br />
                  What you need depends on the challenges you are facing. The most common challenges our clients face:
                </p>
                <div className="space20" />
                <Row>
                  <Col lg={12} md={12}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Operations
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Scalability
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Sales
                      </li>
                    </ul>
                  </Col>
                </Row>
                <div className="space20" />
                <p data-aos="fade-left" data-aos-duration={900}>
                  Talk your problems out and get the right solutions straight from our digital marketing and technology experts!
                </p>
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1200}>
                  <Link className="vl-btn6" href="/consultation">
                    Book Your Consultation
                    <span className="arrow1">
                      <FaArrowRight />
                    </span>
                    <span className="arrow2">
                      <FaArrowRight />
                    </span>
                  </Link>
                </div>
              </div>
            </Col>

            <Col lg={6} md={12} className="mt-4 mt-lg-0">
              <div style={{ position: 'relative', width: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', paddingHorizontal: '4px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '0.05em', textTransform: 'uppercase', color: '#6366f1' }}>
                    Martech Space Castle
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: '500', color: '#64748b' }}>
                    Our Collaborative Ecosystem
                  </span>
                </div>

                <a
                  ref={containerRef}
                  href="https://www.youtube.com/watch?v=KTljq2byeFE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-card-container"
                  style={{
                    display: 'block',
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '16 / 9', 
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
                    backgroundColor: '#000000',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.01)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >

                  <video
                    ref={mainVideoRef}
                    src="/assets/img/all-images/hero/brand.mp4"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover', 
                      zIndex: 1
                    }}
                  />

                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 100%)',
                      zIndex: 2,
                      pointerEvents: 'none'
                    }}
                  />

                  <button
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    style={{
                      position: 'absolute',
                      bottom: '16px',
                      right: '16px',
                      background: 'rgba(0, 0, 0, 0.6)',
                      backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: '16px',
                      cursor: 'pointer',
                      zIndex: 4,
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.8)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.6)'}
                  >
                    {isMuted ? <FaVolumeXmark /> : <FaVolumeHigh />}
                  </button>

                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Solution;