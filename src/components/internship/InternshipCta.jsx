import case12 from 'public/assets/img/all-images/others/intern.avif';
import check1 from 'public/assets/img/icons/check1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const InternCTA = () => {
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
                                <h3>Ready to Invest in Your Future?</h3>
                                <div className="space20" />
                                <p>
                                    Enroll yourself in the Martech Hiring and Internship Academy and receive the hands-on experience, industry insight, and increased self-assurance required to advance your career through career-focused workshops.
                                </p>
                                {/* <div className="btn-area1" data-aos="fade-left" data-aos-duration={1000} style={{marginTop:'20px'}}>
                                    <Link href="" className="vl-btn2">
                                       Start Learning Today. Start Growing Tomorrow. 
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

export default InternCTA
