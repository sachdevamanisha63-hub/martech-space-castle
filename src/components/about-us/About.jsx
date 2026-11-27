'use client';
import aboutimg1 from 'public/assets/img/all-images/about/team2.jpg';
import aboutimg2 from 'public/assets/img/all-images/about/DSC00388.jpg';
import aboutimg3 from 'public/assets/img/all-images/about/about2.jpg';
import bg1 from 'public/assets/img/all-images/bg/service-bg1.png';
import element10 from 'public/assets/img/elements/elements10.png';
import element9 from 'public/assets/img/elements/elements9.png';
import check from 'public/assets/img/icons/check1.svg';
import sublogo1 from 'public/assets/img/icons/sub-logo1.svg';
import useAnimation from '@/hook/useAnimation';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';;
import { Col, Container, Row } from 'react-bootstrap';
// import { CircularProgressbar } from 'react-circular-progressbar';
import { FaArrowRight } from 'react-icons/fa6';

const About = () => {
  const [progressSpeed, setProgressItSolution] = useState(0);
    const [progressSEO, setProgressCyber] = useState(0);
    useEffect(() => {
      useAnimation(96, setProgressItSolution);
      useAnimation(97, setProgressCyber);
    }, []);
  return (
    <>
      <div
        className="about1-section-area-widget sp5"
        style={{
          backgroundImage: `url(${bg1.src})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          overflow: 'hidden',
        }}>
        <Image src={element9} alt="Element" className="elements9" />
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="about-images-area">
                <Image src={element10} alt="Element" className="elements10" />
                <Row className="align-items-center">
                  <Col lg={6} md={6}>
                    <div className="img1 image-anime">
                      <Image src={aboutimg1} alt="About Image 1" />
                    </div>
                    <div className="space30 d-lg-none d-block" />
                  </Col>
                  <Col lg={6} md={6}>
                    <div className="img1 image-anime">
                      <Image src={aboutimg2} alt="About Image 2" />
                    </div>
                    <div className="space30" />
                    <div className="img1 image-anime">
                      <Image src={aboutimg3} alt="About Image 3" />
                    </div>
                  </Col>
                </Row>
                <div className="check-icons aniamtion-key-1">
                  <Image src={check} alt="Check Icon" />
                  <p>With 5+ years of experience IT solution help community.</p>
                </div>
              </div>
            </Col>
            <Col lg={1} />
            <Col lg={5}>
              <div className="about-header-area heading7">
                <h5>
                  <span>
                    <Image src={sublogo1} alt="Sub Logo" />
                  </span>
                  About Martech Solution
                </h5>
                <div className="space24" />
                <h2 className="text-anime-style-3">Leading Digital Marketing Agency In Mohali</h2>
                <div className="space16" />
                <p data-aos="fade-left" data-aos-duration={800}>
                  Embarking on a voyage of your dream is not easy without expert guidance. At Martech Space Castle, we are here to help passionate and aspiring business owners like you. A consultation can set the plot of your unmatched success. <br/><br/>
                  That’s where we begin from, we understand your brand requirements more closely, and suggest you the best suited digital marketing solutions. We tailor the solutions in a concise, smart and affordable way. We are your trusted marketing and technology consultants. See you at the meeting!

                </p>
                <div className="space28" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1200}>
                  <Link href="/consultation" className="vl-btn2">
                    See How We Can Help <FaArrowRight />
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default About
