'use client';
import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row } from 'react-bootstrap';
import { FaAngleLeft, FaAngleRight, FaBullhorn, FaPenNib, FaCode, FaPalette, FaUserCheck } from 'react-icons/fa6';
import Slider from 'react-slick';
import logo4 from 'public/assets/img/icons/sub-logo1.svg';

const service = [
  {
    icon: <FaBullhorn size={40} style={{ color: '#ffffff' }} />,
    title: 'Digital Marketing Overview',
    description: "We have one of the best digital marketing courses where you'll learn all aspects of digital marketing. This program includes basics of marketing concepts, marketing funnel, content research & planning, search engine optimization (SEO), social media management, Google Ads, email marketing and artificial intelligence & AI-driven marketing.",
    colorClass: 'card-purple',
  },
  {
    icon: <FaPenNib size={40} style={{ color: '#ffffff' }} />,
    title: 'Content Creation',
    description: 'At our professional training institute we offer a well planned and structured content creation course that will provide you complete knowledge to create effective content strategies, copy, video scripts, social media posts and more.The program incorporates content planning, ad copy writing, storytelling in content and many more.',
    colorClass: 'card-white',
  },
  {
    icon: <FaCode size={40} style={{ color: '#ffffff' }} />,
    title: 'Web Development',
    description: 'This program will help you acquire the required ability and knowledge to produce minimalistic and effective websites in a user-friendly and responsive manner. In this website management course you will learn how to create website structure, landing pages, website navigation, lead forms, along with basics of UI/UX Understanding.',
    colorClass: 'card-pink',
  },
  {
    icon: <FaPalette size={40} style={{ color: '#ffffff' }} />,
    title: 'Graphic Designing',
    description: 'At our professional training institute we offer one of the best graphic design courses that will help you learn branding, social media design (using Canva and Photoshop) along with necessary design principles. You will learn how to create social media creatives, posters, banners, logos along with basic video editing.',
    colorClass: 'card-yellow',
  },
  {
    icon: <FaUserCheck size={40} style={{ color: '#ffffff' }} />,
    title: 'Personality Development',
    description: "We offer one of the best personality development courses by which your communication abilities will improve, your self-confidence will increase, and along with leadership abilities your work ethics will be developed. In all of these we will provide basic guidance about how to continue personal and professional development.",
    colorClass: 'card-pink',
  },
];

const Digital = () => {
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
                Explore Our Professional Training Programs
              </h5><div className="space18" />
              <p>
                We offer skill development training that will be valuable to you regardless of whether you are a student, a recent graduate, or an established employee. At our professional training institute we focus on creating courses that focus on developing skills that are either industry relevant or require learning via real-world experience.
              </p>
              <div className="space18" />
              <div className="space18" />
                <div className="space18" />
              <h2 className="text-anime-style-3">
               Digital Marketing Program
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
                        {item.icon}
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

export default Digital;