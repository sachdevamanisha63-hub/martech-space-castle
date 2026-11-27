'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row } from 'react-bootstrap';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6';
import Slider from 'react-slick';

import icon17 from 'public/assets/img/icons/service-icon17.svg';
import icon1  from 'public/assets/img/icons/service-icon6.svg';
import icon2  from 'public/assets/img/icons/service-icon1.svg';
import icon3  from 'public/assets/img/icons/service-icon6.svg';
import logo4  from 'public/assets/img/icons/sub-logo1.svg';

const service = [
  {
    image: icon17,
    title: 'Creative & Branding',
    description: "Rejuvenating your brand's face, look and feel. From brand to an unforgettable feeling.",
    colorClass: 'card-purple',
  },
  {
    image: icon1,
    title: 'Website Development',
    description: 'We have experienced experts to develop the base of your brand. Future proof to sustain.',
    colorClass: 'card-white',
  },
  {
    image: icon2,
    title: 'Digital Marketing',
    description: 'Just You, You & You! Leave your footprints everywhere. Talk out loud with your audience.',
    colorClass: 'card-pink',
  },
  {
    image: icon3,
    title: 'Software & App Development',
    description: 'Go beyond one-fit-for-all solutions, choose custom-solutions and tap on uniqueness.',
    colorClass: 'card-yellow',
  },
];

const Service = () => {
  const sliderRef = useRef(null);
  const [hasMounted, setHasMounted]     = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    setHasMounted(true);
    const update = () => {
      const w = window.innerWidth;
      if (w < 768)      setSlidesToShow(1);
      else if (w < 992) setSlidesToShow(2);
      else              setSlidesToShow(3);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2800,
    arrows: false,
    speed: 700,
    slidesToShow,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  if (!hasMounted) return null;

  return (
    <div className="service5-section-area">
      <Container>
        <Row>
          <Col lg={10}>
            <div className="service-header heading7 space-margin60">
              <h5>
                <span><Image src={logo4} alt="logo" /></span>
                Our Solution
              </h5>
              <div className="space18" />
              <h2 className="text-anime-style-3">
                All-in-One Marketing &amp; Technology Solutions We Offer
              </h2>
            </div>
          </Col>
        </Row>

        <Row>
          <Col lg={12}>
            <div className="service5-slider-wrap" key={`s-${slidesToShow}`}>
              <Slider ref={sliderRef} {...settings}>
                {service.map((item, idx) => (
                  <div key={idx} className="slide-pad">
                    <div className={`sv5-card ${item.colorClass}`}>
                      <div className="sv5-card__icon">
                        <Image src={item.image} alt={item.title} />
                      </div>
                      <div className="space24" />
                      <div className="sv5-card__body">
                        <Link href="/service">{item.title}</Link>
                        <div className="space18" />
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>

              <div className="sv5-nav">
                <button type="button" onClick={() => sliderRef.current?.slickPrev()}>
                  <FaAngleLeft />
                </button>
                <button type="button" onClick={() => sliderRef.current?.slickNext()}>
                  <FaAngleRight />
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Service;