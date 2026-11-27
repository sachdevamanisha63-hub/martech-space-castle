'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row } from 'react-bootstrap';
import { FaAngleLeft, FaAngleRight, FaStar } from 'react-icons/fa6';
import Slider from 'react-slick';

import bg6 from 'public/assets/img/all-images/bg/cta-counter-bg.jpg';
import img1 from 'public/assets/img/all-images/testimonial/A2A-Icon.png';
import img2 from 'public/assets/img/all-images/testimonial/B-Aesthetico-Icon.png';
import img3 from 'public/assets/img/all-images/testimonial/Milestone-World-Icon.png';
import img4 from 'public/assets/img/all-images/testimonial/Franco-Lease-Icon.png';
import img5 from 'public/assets/img/all-images/testimonial/Theronation-Healthcare-Icon.png';
import img6 from 'public/assets/img/all-images/testimonial/Headway-Properties-Icon.png';
import element40 from 'public/assets/img/elements/elements40.png';
import element46 from 'public/assets/img/elements/elements46.png';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';


const testimonials = [
  {
    image: img2,
    name: 'B-Aesthetico',
    role: 'Cosmetics & Beauty Products',
    description:
      'Has provided us on with top-notch IT services. Their solutions are tailored to our business, &amp; their ongoing support is second to none. We’ve seen significant improvements in our productivity and.',
  },
  {
    image: img4,
    name: 'Franco Lease',
    role: 'Franchise Business',
    description:
      'Great work team! Thank you for curating the website with so much precision and perfection. The poem you crafted for the motivational video describes our message well, loved the idea. Highly recommended!',
  },
  {
    image: img3,
    name: 'Milestone World',
    role: 'Real Estate',
    description:
      'Nice work team! The Logo is really impressive and the website you crafted is exactly the same as I was looking for. Well-structured content with minimalistic design, highly recommended!',
  },
  {
    image: img1,
    name: 'Accounts 2 Arun',
    role: 'Financial Accounting',
    description:
      'I got a stunning website exactly the way I wanted - with utmost professionalism and quality content. I believe it will elevate our digital credibility. Thank you Martech Space Castle, Highly Recommended!',
  },
  {
    image: img6,
    name: 'Headway Properties',
    role: 'Real Estate',
    description:
      'Thank you team, for designing such an intuitive, professional and project focussed website just the way we imagined. It is not only a website but also a platform that builds an empire of ease and credibility.',
  },
  {
    image: img5,
    name: 'Theronation Healthcare',
    role: ' Health Care',
    description:
      'We honestly had no clue where to begin online — but MarTech Space Castle made it all feel so easy. They built us a clean, trustworthy website, fixed up our Google presence, and their ads are already bringing in real patients. It genuinely feels like they’re part of our team!',
  },
]

const Testimonial = () => {
  const sliderRef = useRef(null);
    const [hasMounted, setHasMounted] = useState(false);
    const [slidesToShow, setSlidesToShow] = useState(3);
  
    useEffect(() => {
      setHasMounted(true);
  
      const updateSlides = () => {
        const width = window.innerWidth;
        if (width < 768) {
          setSlidesToShow(1);
        } else if (width < 992) {
          setSlidesToShow(2);
        } else {
          setSlidesToShow(3);
        }
      };
  
      updateSlides();
      window.addEventListener('resize', updateSlides);
      return () => window.removeEventListener('resize', updateSlides);
    }, []);
  

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
    speed: 600,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 786,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 360,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
    if (!hasMounted) return null;
  return (
    <>
      <div
        className="testimonial5-section-area sp5"
        style={{
          backgroundImage: `url(${bg6.src})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
        }}>
        <Image src={element46} alt="Element" className="elements46" />
        <Container>
          <Row>
            <Col lg={5}>
              <div className="testimonial-heading heading1 space-margin60">
                <h5>
                  <span>
                    <Image src={logo1} alt="Logo" />
                  </span>
                  Testimonials
                </h5>
                <div className="space18" />
                <h2 className="text-anime-style-3">Stories of Growth and Success</h2>
              </div>
            </Col>
          </Row>
          <Row>
            <Col lg={12}>
              <div className="testimonial4-slider owl-carousel" >
                <Slider Slider {...settings} ref={sliderRef} key={`slider-logic-${slidesToShow}`}>
                  {testimonials.map((item, idx) => (
                    <div key={idx} className="testimonial-review-box">
                      <div className="man-text">
                        <div className="man">
                          <Image src={item.image} alt="Testimonials Logo Image" />
                        </div>
                        <div className="text">
                          <Link href="/">{item.name}</Link>
                          <div className="space12" />
                          <p>{item.role}</p>
                        </div>
                      </div>
                      <div className="space24" />
                      <p>“{item.description}”</p>
                      <div className="space24" />
                      <div className="logo-area">
                        <Image src={element40} alt="Element" />
                        <ul className="d-inline-flex gap-1 m-0">
                          <li>
                            <FaStar className="fa-solid" />
                          </li>
                          <li>
                            <FaStar className="fa-solid" />
                          </li>
                          <li>
                            <FaStar className="fa-solid" />
                          </li>
                          <li>
                            <FaStar className="fa-solid" />
                          </li>
                          <li>
                            <FaStar className="fa-solid" />
                          </li>
                        </ul>
                      </div>
                    </div>
                  ))}
                </Slider>
                {/* Custom navigation buttons */}
                <div className="owl-nav">
                  <button
                    className="owl-prev"
                    onClick={() => sliderRef.current?.slickPrev()}
                  >
                    <FaAngleLeft />
                  </button>
                  <button
                    className="owl-next"
                    onClick={() => sliderRef.current?.slickNext()}
                  >
                    <FaAngleRight />
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Testimonial
