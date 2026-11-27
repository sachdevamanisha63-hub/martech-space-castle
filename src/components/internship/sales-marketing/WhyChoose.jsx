import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight, FaLightbulb, FaGlobe, FaChartLine } from 'react-icons/fa6';

const service = [
  { 
    icon: <FaLightbulb size={40} style={{ color: '#ffffff' }} />, 
    title: 'Industry-Oriented Learning', 
    dec: 'You will learn practical sales and business development strategies that are relevant to today’s organizations and do not strictly rely on purely theoretical concepts.', 
    number: 1 
  },
  { 
    icon: <FaGlobe size={40} style={{ color: '#ffffff' }} />, 
    title: 'Corporate Readiness', 
    dec: 'In this program, you will develop measurable competencies such as professional communication skills, workplace behavior, time management abilities, and business reporting skills.', 
    number: 2 
  },
  { 
    icon: <FaChartLine size={40} style={{ color: '#ffffff' }} />, 
    title: 'Consultative Selling Approach', 
    dec: 'You will learn about the customer challenges, build rapport with the customer, and recommend solutions that will allow you to establish lasting relationships with all your customers.', 
    number: 3 
  },
  { 
    icon: <FaLightbulb size={40} style={{ color: '#ffffff' }} />, 
    title: 'Global Business Exposure', 
    dec: 'Learn about the way companies conduct their business globally by exploring numerous aspects of doing business across borders such as how to communicate effectively with people from different cultures.', 
    number: 4 
  },
  { 
    icon: <FaGlobe size={40} style={{ color: '#ffffff' }} />, 
    title: 'Technology-Driven Business Learning', 
    dec: 'This program helps you find out about how companies use CRM systems, ERP systems, automation, along with digital transformation processes in today’s competitive world.', 
    number: 5
  },
  { 
    icon: <FaChartLine size={40} style={{ color: '#ffffff' }} />, 
    title: 'Career Development Support', 
    dec: 'Through hands-on project-based learning, you will gain experience that builds a strong resume eventually improving your interviewing skills, and preparing for future leadership opportunities.', 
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
                  <h2 className="text-anime-style-3">Why Choose This Program?</h2>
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