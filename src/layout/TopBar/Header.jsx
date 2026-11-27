'use client';

import logoBlack from '../../../public/assets/img/logo/Martech-Black-Logo.png';
import logoWhite from '../../../public/assets/img/logo/Martech-White-Logo.png';
import React from 'react';
import MobileMenu from './components/MobileMenu';
import useScrollEvent from '@/hook/useScrollEvent';
import useToggle from '@/hook/useToggle';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Col, Container, Row } from 'react-bootstrap';
import { FaAngleDown, FaAngleRight, FaArrowRight, FaBarsStaggered } from 'react-icons/fa6';

const Header = () => {
  const { scrollY } = useScrollEvent()
  const { isOpen: openMobilMenu, toggle: toggleMobilMenu } = useToggle()
  const pathname = usePathname()

  const isHome = pathname === '/'
  const isScrolled = scrollY > 100

  const showWhiteNav = isHome && !isScrolled

  const logoSrc = showWhiteNav ? logoWhite : logoBlack

  const headerClasses = [
    'vl-header-area',
    'vl-transparent-header',
    isScrolled ? 'header-sticky' : '',
    showWhiteNav ? 'header-white-nav' : '',
    !isHome ? 'header-solid-bg' : '',
  ].filter(Boolean).join(' ')

  return (
    <>
      <header className="homepage5-body">
        <div id="vl-header-sticky" className={headerClasses}>
          <Container className="headerfix">
            <Row className="align-items-center row-bg4">
              <Col lg={2} md={6} xs={6}>
                <div className="vl-logo">
                  <Link href="/">
                    <Image src={logoSrc} alt="Martech Logo" priority={true} blurDataURL={logoSrc} />
                  </Link>
                </div>
              </Col>
              <Col lg={8} className="d-none d-lg-block">
                <div className="vl-main-menu text-center">
                  <nav className="vl-mobile-menu-active">
                    <ul className="p-0 m-0">
                      <li className="has-dropdown">
                        <Link href="/"> Home</Link>
                      </li>
                      <li>
                        <Link href="">
                          What We Offer
                          <span>
                            <FaAngleDown className="fa-solid d-lg-inline d-none" />
                          </span>
                        </Link>
                        <ul className="sub-menu">
                          <li>
                            <a href="/service/">Our Services</a>
                          </li>
                          <li>
                            <a href="/marketing-strategy-consultation/">Marketing Strategy Consultation</a>
                          </li>
                          <li>
                            <a href="/marketing-technology-consultation/">Marketing Technology Consultation</a>
                          </li>
                          <li>
                            <a href="https://seospacecastle.in/" target="_blank" rel="noopener noreferrer">
                              Our Digital Marketing Services
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <Link href="/channel-partner/">Channel Partner</Link>
                      </li>
                      <li>
                        <Link href="/about/">About Us</Link>
                      </li>
                      <li>
                        <Link href="/blogs/">
                          Blogs
                        </Link>
                      </li>
                      <li>
                        <Link href="/contact/">Contact</Link>
                      </li>
                      <li>
                        <Link href="/careers">
                          Careers
                          <span>
                            <FaAngleDown className="fa-solid d-lg-inline d-none" />
                          </span>
                        </Link>

                        <ul className="sub-menu">
                          <li>
                            <Link href="/hiring/">Hiring</Link>
                          </li>

                          <li className="has-dropdown">
                            <Link href="/internship/">
                              Internship
                              <span>
                                <FaAngleDown className="fa-solid d-lg-inline d-none" />
                              </span>
                            </Link>

                            <ul className="sub-menu deep-menu">
                              <li>
                                <Link href="/digital-marketing">Digital Marketing</Link>
                              </li>
                              <li>
                                <Link href="/sales-marketing">Sales Marketing</Link>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </nav>
                </div>
              </Col>
              <Col lg={2} md={6} xs={6}>
                <div className="vl-hero-btn d-none d-lg-block text-end">
                  <span className="vl-btn-wrap text-end">
                    <Link className="vl-btn6 book-now" href="/consultation" style={{ fontSize: '15px !important', padding: '8px !important' }}>
                      Talk to an Expert
                      <span className="arrow1">
                        <FaArrowRight className="fa-solid" />
                      </span>
                      <span className="arrow2">
                        <FaArrowRight className="fa-solid" />
                      </span>
                    </Link>
                  </span>
                </div>
                <div className="vl-header-action-item d-block d-lg-none">
                  <button
                    onClick={toggleMobilMenu}
                    type="button"
                    className={`vl-offcanvas-toggle ${showWhiteNav ? 'text-white' : ''}`}
                    style={{ color: showWhiteNav ? '#ffffff' : undefined }}
                  >
                    <FaBarsStaggered />
                  </button>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
        <MobileMenu toggleMobilMenu={toggleMobilMenu} openMobilMenu={openMobilMenu} />
      </header>
    </>
  )
}

export default Header