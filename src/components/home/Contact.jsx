'use client';
import CallToActionForm from "@/src/forms/call-to-action-form";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row } from 'react-bootstrap';
// import { FaArrowRight } from 'react-icons/fa6';
import { useRouter } from 'next/navigation';

// Assets
import img2 from 'public/assets/img/all-images/others/Contact-Images-501-X-548.png';
import mail2 from 'public/assets/img/icons/mail2.svg';
import phn2 from 'public/assets/img/icons/phn2.svg';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';
import time2 from 'public/assets/img/icons/time2.svg';

const social = [
  {
    image: phn2,
    title: 'Phone',
    links: [{ label: '+91 6239845962', url: 'tel:+916239845962' }],
  },
  {
    image: mail2,
    title: 'Our Email',
    links: [{ label: 'support@martechspacecastle.com', url: 'mailto:support@martechspacecastle.com' }],
  },
  {
    image: time2,
    title: 'Office Address',
    links: [
      {
        label:
          'Mohali Citi Center 2, 242-4th floor, F Block, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Punjab 140306',
        url: 'https://maps.app.goo.gl/FQvphdpSXkEMVmpN8',
      },
    ],
  },
];

const Contact = () => {
  const router = useRouter();

  return (
    <div className="contact-inner-area sp5">
      <Container>
        <Row>
          <Col lg={12} className="m-auto">
            <div className="heading7 text-center">
              <h5>
                <span>
                  <Image src={logo1} alt="logo" />
                </span>
               Not Sure What To Do Next For Digital Growth?
              </h5>
              <div className="space20" />
              <h2>Book Your Consultation</h2>
            </div>

            <div className="space40" />

            {/* Contact Info */}
            <Row>
              {social.map((item, idx) => (
                <Col key={idx} xl={4} lg={6} md={6}>
                  <div className="widget-contactbox">
                    <div className="icons">
                      <Image src={item.image} alt={item.title} />
                    </div>
                    <div className="content">
                      <h4>{item.title}</h4>
                      {item.links.map((link, linkIdx) =>
                        link.url ? (
                          <a
                            key={linkIdx}
                            href={link.url}
                            target={link.url.startsWith('http') ? '_blank' : '_self'}
                            rel="noopener noreferrer"
                            className="d-block"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <p key={linkIdx} className="d-block mb-0">
                            {link.label}
                          </p>
                        )
                      )}
                    </div>
                  </div>
                  <div className="space30 d-xl-none d-lg-block d-block" />
                </Col>
              ))}
            </Row>

            <div className="space60" />

            {/* Contact Form */}
            <Row>
              <Col lg={6}>
                <div className="img1 image-anime">
                  <Image src={img2} alt="Contact" width={526} height={575} className="img-fluid" />
                </div>
              </Col>
              <Col lg={6}>
                <div className="contact-author-boxarea">
                  <h3>Get Expert Recommendations</h3>
                  <div className="space8" />
                  <CallToActionForm />
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Contact;
