import demo1 from '@/assets/img/all-images/demo/demo-img1.png';
import demo2 from '@/assets/img/all-images/demo/demo-img2.png';
import demo3 from '@/assets/img/all-images/demo/demo-img3.png';
import demo4 from '@/assets/img/all-images/demo/demo-img4.png';
import demo5 from '@/assets/img/all-images/demo/demo-img5.png';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Row } from 'react-bootstrap';
import { FaAngleDown, FaAngleRight, FaArrowRight } from 'react-icons/fa6';
const TopMenu = ({
  classname,
  arrow,
  button
}) => {
  return <>
      <ul className='p-0 m-0'>
        <li className="has-dropdown">
          <Link href="">
            Home
            <span>
              <FaAngleDown className="fa-solid d-lg-inline d-none m-1" />
            </span>
          </Link>
          <div className="vl-mega-menu">
            <div className="vl-home-menu">
              <Row className="gx-3 row-cols-1 row-cols-md-1 row-cols-lg-5">
                <Col>
                  <div className="vl-home-thumb">
                    <div className="img1">
                      <Image src={demo1} alt="Demo Images" />
                    </div>
                    <Link href="/multi/home-1">Eitech - Homepage 01</Link>
                    <div className={`${classname}`}>
                      <Link href="/multi/home-1" className={`${button}`}>
                        <span className="demo">Multi Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                      <div className="space16" />
                      <Link href="/single/home-1" target="_blank" className={`${button}`}>
                        <span className="demo">One Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                    </div>
                    <div className="space20 d-lg-none d-block" />
                  </div>
                </Col>
                <Col>
                  <div className="vl-home-thumb">
                    <div className="img1">
                      <Image src={demo2} alt="Demo Images" />
                    </div>
                    <Link href="/multi/home-2">Eitech - Homepage 02</Link>
                    <div className={`${classname}`}>
                      <Link href="/multi/home-2" className={`${button}`}>
                        <span className="demo">Multi Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                      <div className="space16" />
                      <Link href="/single/home-2" target="_blank" className={`${button}`}>
                        <span className="demo">One Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                    </div>
                    <div className="space20 d-lg-none d-block" />
                  </div>
                </Col>
                <Col>
                  <div className="vl-home-thumb">
                    <div className="img1">
                      <Image src={demo3} alt="Demo Images" />
                    </div>
                    <Link href="/multi/home-3">Eitech - Homepage 03</Link>
                    <div className={`${classname}`}>
                      <Link href="/multi/home-3" className={`${button}`}>
                        <span className="demo">Multi Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                      <div className="space16" />
                      <Link href="/single/home-3" target="_blank" className={`${button}`}>
                        <span className="demo">One Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                    </div>
                    <div className="space20 d-lg-none d-block" />
                  </div>
                </Col>
                <Col>
                  <div className="vl-home-thumb">
                    <div className="img1">
                      <Image src={demo4} alt="Demo Images" />
                    </div>
                    <Link href="/multi/home-4">Eitech - Homepage 04</Link>
                    <div className={`${classname}`}>
                      <Link href="/multi/home-4" className={`${button}`}>
                        <span className="demo">Multi Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                      <div className="space16" />
                      <Link href="/single/home-4" target="_blank" className={`${button}`}>
                        <span className="demo">One Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                    </div>
                    <div className="space20 d-lg-none d-block" />
                  </div>
                </Col>
                <Col>
                  <div className="vl-home-thumb">
                    <div className="img1">
                      <Image src={demo5} alt="Demo Images" />
                    </div>
                    <Link href="/multi/home-5">Eitech - Homepage 05</Link>
                    <div className={`${classname}`}>
                      <Link href="/multi/home-5" className={`${button}`}>
                        <span className="demo">Multi Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                      <div className="space16" />
                      <Link href="/single/home-5" target="_blank" className={`${button}`}>
                        <span className="demo">One Page</span>
                        {arrow ? <></> : <span className="arrow">
                            <FaArrowRight />
                          </span>}
                      </Link>
                    </div>
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </li>
        <li className="has-dropdown">
          <Link href="">
            Pages
            <span>
              <FaAngleDown className="fa-solid d-lg-inline d-none m-1" />
            </span>
          </Link>
          <ul className="sub-menu">
            <li>
              <Link href="/pages/about">About Us</Link>
            </li>
            <li>
              <Link href="/pages/team">Our Team</Link>
            </li>
            <li>
              <Link href="/pages/testimonial">Testimonials</Link>
            </li>
            <li>
              <Link href="/pages/contact">Contact Us</Link>
            </li>
            <li>
              <Link href="/pages/faq">FAQ,s</Link>
            </li>
            <li>
              <Link href="/pages/error">404</Link>
            </li>
          </ul>
        </li>
        <li>
          <Link href="">
            Services
            <span>
              <FaAngleDown className="fa-solid d-lg-inline d-none m-1" />
            </span>
          </Link>
          <ul className="sub-menu">
            <li>
              <Link href="/service">Our Service</Link>
            </li>
            <li>
              <Link href="" className="span-arrow">
                Service Details
                <span>
                  <FaAngleRight className="fa-solid d-lg-block d-none" />
                </span>
              </Link>
              <ul className="sub-menu menu1">
                <li>
                  <Link href="/service-left">Service Left</Link>
                </li>
                <li>
                  <Link href="/service-right">Service RIght</Link>
                </li>
                <li>
                  <Link href="/service-single">Service Single</Link>
                </li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <Link href="">
            Case Study
            <span>
              <FaAngleDown className="fa-solid d-lg-inline d-none m-1" />
            </span>
          </Link>
          <ul className="sub-menu">
            <li>
              <Link href="/case">Case Study</Link>
            </li>
            <li>
              <Link href="#" className="span-arrow">
                Case Details
                <span>
                  <FaAngleRight className="fa-solid d-lg-block d-none" />
                </span>
              </Link>
              <ul className="sub-menu menu1">
                <li>
                  <Link href="/case-left">Case Study Left</Link>
                </li>
                <li>
                  <Link href="/case-right">Case Study Right</Link>
                </li>
                <li>
                  <Link href="/case-single">Case Study Single</Link>
                </li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <Link href="">
            Blogs
            <span>
              <FaAngleDown className="fa-solid d-lg-inline d-none m-1" />
            </span>
          </Link>
          <ul className="sub-menu">
            <li>
              <Link href="" className="span-arrow">
                Our Blogs
                <span>
                  <FaAngleRight className="fa-solid d-lg-block d-none" />
                </span>
              </Link>
              <ul className="sub-menu menu1">
                <li>
                  <Link href="/blog1">Blog One</Link>
                </li>
                <li>
                  <Link href="/blog2">Blog Two</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="" className="span-arrow">
                Blog Sidebar
                <span>
                  <FaAngleRight className="fa-solid d-lg-block d-none" />
                </span>
              </Link>
              <ul className="sub-menu menu1">
                <li>
                  <Link href="/blog-leftv1">Blog Left V1</Link>
                </li>
                <li>
                  <Link href="/blog-leftv2">Blog Left V2</Link>
                </li>
                <li>
                  <Link href="/blog-rightv1">Blog Right V1</Link>
                </li>
                <li>
                  <Link href="/blog-rightv2">Blog Right V2</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="" className="span-arrow">
                Blog Details
                <span>
                  <FaAngleRight className="fa-solid d-lg-block d-none" />
                </span>
              </Link>
              <ul className="sub-menu menu1">
                <li>
                  <Link href="/blog-left">Blog Left</Link>
                </li>
                <li>
                  <Link href="/blog-right">Blog Right</Link>
                </li>
                <li>
                  <Link href="/blog-single">Blog Single</Link>
                </li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <Link href="/pages/contact">Contact</Link>
        </li>
      </ul>
    </>;
};
export default TopMenu;