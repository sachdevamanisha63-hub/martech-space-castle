import case12 from 'public/assets/img/all-images/service/msc/No-more-Winging-Up-1200-X-700.png';
import check1 from 'public/assets/img/icons/check1.svg';
import Image from 'next/image';
// import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
// import { FaArrowRight, FaMagnifyingGlass } from 'react-icons/fa6';

const Service = () => {
  return (
    <>
      <div className="case-single-section-area sp5">
        <Container>
          <Row>
            <Col lg={12}>
              <div className="case-sider-widget-area rightside">
                <div className="img1 image-anime">
                  <Image src={case12} alt="No More Winging Up" width={1200} height={460} className="img-fluid" />
                </div>
                <div className="space32" />
                <h3>No more Winging Up, Let's Create A Solid Marketing Strategy</h3>
                <div className="space20" />
                <p>
                 In such a competitive digital space where everybody is relying on guess work you can take the lead by incorporating the appropriate strategy. Discuss everything about your brand with us to set the consistent mood and brand language everywhere. Then by going through the metrics and data, analysing it, comparing it with competitors we can curate a customised strategy. We help you save time, resources and efforts which most of the business owners waste in misaligned branding, poor targeting, low conversion rates and inconsistent messaging. 
                </p>
                <div className="space50" />
                <h3>Here’s Why You Need Marketing Strategy Solutions</h3>
                <div className="space20" />
                <p>
                  Undoubtedly some of the genuine reasons that can’t be ignored are:
                </p>
                <div className="space12" />
                <Row>
                  <Col lg={4} md={6}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Clarity on Target Audience
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Defined Brand Positioning 
                      </li>
                    </ul>
                  </Col>
                  <Col lg={4} md={6}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Platform Prioritisation
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Data-Driven Decisions 
                      </li>
                    </ul>
                  </Col>
                  <Col lg={4} md={6}>
                    <ul className="list p-0">
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Avoid Costly Mistakes
                      </li>
                      <li>
                        <Image src={check1} alt="Check Icon" />
                        Faster Go-To-Market
                      </li>
                    </ul>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Service
