import case12 from 'public/assets/img/all-images/others/intern2.avif';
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
                                <h3>Ready to Start Your Digital Marketing Career?</h3>
                                <div className="space20" />
                                <p>
                                    You do not learn how to perform the work of the internet. You learn how to use marketing through Martech Space Castle's Digital Marketing Program. You gain backend and real-life examples, practical experience in marketing with AI technology, knowledge of whatever is trending in the industry, and build confidence to be successful in today's internet economy.<br/><br/>
                                    Enroll now to start your successful digital marketing career.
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
