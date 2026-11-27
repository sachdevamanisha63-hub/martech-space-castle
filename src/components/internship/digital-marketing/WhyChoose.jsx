import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight, FaLightbulb, FaGlobe, FaChartLine } from 'react-icons/fa6';

const service = [
  { 
    icon: <FaLightbulb size={40} style={{ color: '#ffffff' }} />, 
    title: 'Learn From Industry Experts', 
    dec: 'Develop real-world skills from professionals that currently manage real marketing campaigns for various businesses.', 
    number: 1 
  },
  { 
    icon: <FaGlobe size={40} style={{ color: '#ffffff' }} />, 
    title: '100% Practical Learning', 
    dec: 'All course-related topics will be demonstrated through projects, case studies, live projects and field experiences.', 
    number: 2 
  },
  { 
    icon: <FaChartLine size={40} style={{ color: '#ffffff' }} />, 
    title: 'AI-Powered Digital Marketing', 
    dec: 'You will learn how AI technologies can positively affect content building, campaign planning, productivity, and the overall success.', 
    number: 3 
  },
  { 
    icon: <FaLightbulb size={40} style={{ color: '#ffffff' }} />, 
    title: 'Build a Professional Portfolio', 
    dec: 'Graduate with projects, marketing, search engine optimization, and content calendars to illustrate your abilities.', 
    number: 4 
  },
  { 
    icon: <FaGlobe size={40} style={{ color: '#ffffff' }} />, 
    title: 'Live Project Experience', 
    dec: 'You will run live marketing projects and learn how companies and firms execute internet marketing.', 
    number: 5
  },
  { 
    icon: <FaChartLine size={40} style={{ color: '#ffffff' }} />, 
    title: 'Career Guidance & Placement Assistance', 
    dec: 'Coaching for interviews, resume preparation, and portfolio assistance are provided to help you start successfully.', 
    number: 6
  },
]

const WhyChoose = () => {
  return (
    <>
      <div className="service1-section-area sp5">
        <Container>
          <Row>
            <Col lg={12} md={12}>
                <div className="about6-header heading7 bg-heading">
                  <h2 className="text-anime-style-3">Why Choose Martech Space Castle?</h2>
                  <div className="space50" />
                </div>    
            </Col>
          </Row>
          <Row>
            {service.map((item, idx) => (
              <Col lg={4} md={6} key={idx} data-aos="zoom-in" data-aos-duration={800 + idx * 100}>
                <div className="service1-boxarea">
                  <div className="icons">
                    {item.icon}
                  </div>
                  <div className="arrow">
                    <Link href="/">
                      <FaArrowRight />
                    </Link>
                  </div>
                  <div className="space24" />
                  <Link href="/">{item.title}</Link>
                  <div className="space16" />
                  <p>{item.dec}</p>
                  <div className="space24" />
                  <h5>0{item.number}</h5>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  )
}

export default WhyChoose;