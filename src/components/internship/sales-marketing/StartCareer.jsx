import case12 from 'public/assets/img/all-images/others/intern3.avif';
import check1 from 'public/assets/img/icons/check1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';

const StartCareer = () => {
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
                                <h3>Why This Program Stands Out</h3>
                                <div className="space20" />
                                <p>
                                   This training will prepare you to be a well-rounded business professional and not simply a sales representative whose primary function is to close sales. Through this training, you will gain the ability to think strategically about your customers and the market, communicate with confidence and use technology.
                                </p>
                                {/* <div className="btn-area1" data-aos="fade-left" data-aos-duration={1000} style={{ marginTop: '20px' }}>
                                    <Link href="" className="vl-btn2">
                                        Choose your role!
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

export default StartCareer 
