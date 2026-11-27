import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight, FaLightbulb, FaGlobe, FaChartLine } from 'react-icons/fa6';

const service = [
  { 
    icon: <FaLightbulb size={40} style={{ color: '#ffffff' }} />, 
    title: 'Foundation Building', 
    dec: 'Train yourself properly and have the ability to provide you with the best resources possible by assisting you to create a successful business idea with all that you have to offer to the world.', 
    number: 1 
  },
  { 
    icon: <FaGlobe size={40} style={{ color: '#ffffff' }} />, 
    title: 'Global Business & Exposure', 
    dec: 'Build the skills to grow your business through global markets, digital marketing, e-commerce, and effective communication while reaching new customers with confidence.', 
    number: 2 
  },
  { 
    icon: <FaChartLine size={40} style={{ color: '#ffffff' }} />, 
    title: 'Execution, Analytics & Leadership', 
    dec: 'Develop leadership skills through teamwork, communication, business analysis, and real-world problem-solving to confidently lead projects and make smarter business decisions.', 
    number: 3 
  },
]

const Sales = () => {
  return (
    <>
      <div className="service1-section-area sp5">
        <Container>
          <Row>
            <Col lg={12} md={12}>
                <div className="about6-header heading7 bg-heading">
                  <h2 className="text-anime-style-3">Sales & Marketing</h2>
                  <div className="space50" />
                  <p>In this course you will learn how to influence consumer purchase behaviour and how to apply various methods and techniques that will assist you in selling products, negotiating and generating leads, so that you can build positive relationships with customers and in turn help their businesses grow.</p>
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

export default Sales;