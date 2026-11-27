'use client'

import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row } from 'react-bootstrap';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube, FaPinterest } from 'react-icons/fa6';

// Assets
import email from '../../../public/assets/img/icons/email1.svg';
import location1 from '../../../public/assets/img/icons/location1.svg';
import phn1 from '../../../public/assets/img/icons/phn1.svg';
import logo from '../../../public/assets/img/logo/Martech-Black-Logo.png';

// Current year util
const currentYear = new Date().getFullYear()


const icons = [
  { url: 'https://www.facebook.com/MartechSpaceCastle/', icon: FaFacebookF, background: '#1877F2' },
  { url: 'https://www.instagram.com/martechspacecastle/', icon: FaInstagram, background: 'linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)' },
  { url: 'https://www.linkedin.com/company/martech-space-castle/', icon: FaLinkedinIn, background: '#0A66C2' },
  { url: 'https://x.com/MarTechSpace', icon: FaXTwitter, background: '#000000' },
  { url: 'https://www.youtube.com/@MarTechSpaceCastle', icon: FaYoutube, background: '#FF0000' },
  { url: 'https://in.pinterest.com/martechspacecastle/', icon: FaPinterest, background: '#E60023' },
]

export const link  = [
  { url: '/', name: 'Home' },
  { url: '/about/', name: 'About Us' },
  { url: '/blogs/', name: 'Blog’s' },
  { url: '/faq/', name: 'FAQ’S' },
  { url: '/testimonial/', name: 'Testimonial' },
  { url: '/contact/', name: 'Contact Us' },
]

export const services = [
  { url: '/service/', name: 'Creative & Branding' },
  { url: '/service/', name: 'Website Development' },
  { url: '/service/', name: 'Digital Marketing' },
  { url: '/service/', name: 'Software & App Development' },
  { url: '/privacy-policy/', name: 'Privacy Policy' },
  { url: '/terms-condition/', name: 'Terms & Condition' },
]

const Footer = () => {
  return (
    <div className="vl-footer1-section-area sp8">
      <Container>
        <Row>
          {/* Logo + Contact Info */}
          <Col lg={3} md={6}>
            <div className="footer-logo1">
              <Image src={logo} alt="MarTech Logo" width={180} height={60} priority />
            </div>
            <div className="space15" />
            <div className="vl-footer-widget-lo">
              <ul className="p-0 m-0">
                <li>
                  <a href="tel:+916239845962">
                    <Image src={phn1} alt="Phone" width={20} height={20} priority />
                    +91 6239845962
                  </a>
                </li>
                <li>
                  <a href="mailto:support@martechspacecastle.com">
                    <Image src={email} alt="Email" width={20} height={20} priority />
                    support@martechspacecastle.com
                  </a>
                </li>
                <li>
                  <a href="https://maps.app.goo.gl/gFthAQrxtoUmGy7z9" target="_blank" rel="noopener noreferrer">
                    <Image src={location1} alt="Location" width={20} height={20} priority />
                    Mohali Citi Center 2, 242-4th floor, F Block, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Punjab 140306
                  </a>
                </li>
              </ul>
            </div>
            <div className="space24" />
            <div className="footer-logo1">
              <ul className="p-0 m-0 d-flex gap-2">
                {icons.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <li key={idx}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-bg"
                        style={{ background: item.background }}
                      >
                        <Icon />
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <div className="space30 d-md-none d-block" />
            <div className="vl-footer-widget">
              <h3>Quick Links</h3>
              <div className="space20" />
              <ul className="p-0 m-0">
                {link.map((item, idx) => (
                  <li key={idx}>
                    <Link href={item.url}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </Col>

          {/* Services */}
          <Col lg={3} md={6}>
            <div className="vl-footer-widget">
              <div className="space30 d-lg-none d-block" />
              <h3>Our Services</h3>
              <div className="space20" />
              <ul className="p-0 m-0">
                {services.map((item, idx) => (
                  <li key={idx}>
                    <Link href={item.url}>{item.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </Col>

          {/* Google Map */}
          <Col lg={4} md={6}>
            <div className="vl-footer-widget">
              <div className="space30 d-lg-none d-block" />
              <h3>Office Location</h3>
              <div className="space20" />
              <div className="map-items">
                <div className="googpemap">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.925237737174!2d76.7599255!3d30.6360645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390feb9c738e87f5%3A0x34e1a734f1f783b!2sMartech%20Space%20Castle!5e0!3m2!1sen!2sin!4v1752219460258!5m2!1sen!2sin"
                    width="100%"
                    height="300"
                    loading="lazy"
                    allowFullScreen
                    title="MarTech Map"
                  ></iframe>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* Copyright */}
        <div className="space30" />
        <Row>
          <Col lg={12}>
            <div className="vl-copyright-area">
              <p>
                © Copyright {currentYear} | <b>Martech Space Castle</b> | All rights reserved.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Footer
