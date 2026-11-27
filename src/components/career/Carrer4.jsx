import case12 from 'public/assets/img/all-images/others/career2.avif';
import check1 from 'public/assets/img/icons/check1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const Career4 = () => {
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
                                <h3>Don't Wait for Opportunities—Create Them</h3>
                                <div className="space20" />
                                <p>
                                    Enroll today and start building the skills, confidence, and experience that help you stand out in a competitive world.
                                    <br /> <br />
                                    Ready to Stand Out From the Crowd? Gain practical experience and industry-ready skills with Martech Space Castle.
                                </p>
                                {/* <div className="btn-area1" data-aos="fade-left" data-aos-duration={1000} style={{ marginTop: '20px' }}>
                                    <Link href="" className="vl-btn2">
                                        Book a free demo class!
                                    </Link>
                                </div> */}
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    )
}

export default Career4
