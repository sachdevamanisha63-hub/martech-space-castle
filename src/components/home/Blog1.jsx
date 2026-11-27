// import bg1 from '@/assets/img/all-images/bg/service-bg1.png'
import blog1 from 'public/assets/img/all-images/blogs/don-t-ignore-this-wordpress-plugin-warning-4-000-sites-already-at-risk-of-complete-takeover.jpg';
import blog2 from 'public/assets/img/all-images/blogs/how-to-choose-the-right-digital-marketing-consultant-for-your-business.jpg';
import blog3 from 'public/assets/img/all-images/blogs/hyper-personalization.jpg';
import calender3 from 'public/assets/img/icons/calender3.svg';
import logo from 'public/assets/img/icons/sub-logo1.svg';
import user1 from 'public/assets/img/icons/user1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';

const blog = [

  {
    image: blog3,
    date: '17 June 2026',
    auth: 'MarTech SC',
    authorSlug: 'martech-space-castle',
    title: '5 Hyper-Personalization Strategies to Improve Customer Loyalty (AI Marketing)',
    slug: 'hyper-personalization-marketing-customer-loyalty-ai'
  },
  {
    image: blog2,
    date: '15 June 2026',
    auth: 'Gursimran Singh',
    authorSlug: 'gursimran-singh',
    title: 'How to Choose the Right Digital Marketing Consultant for Your Business',
    slug: 'how-to-choose-the-right-digital-marketing-consultant-for-your-business'
  },
  {
    image: blog1,
    date: '8 June 2026',
    auth: 'Divya Bansal',
    authorSlug: 'divya-bansal',
    title: 'WordPress Plugin Warning: 4,000 Sites at Risk of Complete Takeover',
    slug: 'wordpress-plugin-warning-4000-sites-at-risk'
  },
]

const Blog = () => {
  return (
    <>
      <div
        className="vl-blog-bottom-area sp5"
      >
        <Container>
          <Row>
            <Col lg={8} className="m-auto">
              <div className="vl-blog-1-section-box heading7 text-center space-margin60">
                <h5 className="vl-section-subtitle">
                  <span>
                    <Image src={logo} alt="Logo" priority />
                  </span>
                  Our Blog
                </h5>
                <div className="space20" />
                <h2 className="vl-section-title text-anime-style-3">Insights That Help Businesses Grow 
</h2>
              </div>
            </Col>
          </Row>
          <Row>
            {blog.map((item, idx) => (
              <Col lg={4} md={6} key={idx}>
                <div className="vl-blog-1-item">
                  <div className="vl-blog-1-thumb image-anime">
                    <Image src={item.image} alt="Blog Image" priority />
                  </div>
                  <div className="vl-blog-1-content">
                    <div className="vl-blog-meta">
                      <ul className="p-0 m-0">
                        <li>
                          <Link href="">
                            <Image src={calender3} alt="Calender Icon" priority />
                            {item.date}
                          </Link> <span> |&nbsp;</span>
                        </li>
                        <li>
                          <Link href={`/authors/${item.authorSlug}`}>
                            <Image src={user1} alt="Author Image" /> {item.auth}
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div className="space16" />
                    <h4 className="vl-blog-1-title">
                      <Link href={`/blogs/${item.slug}`}>{item.title}</Link>
                    </h4>
                    <div className="space20" />
                    <Link href={`/blogs/${item.slug}`} className="readmore">
                      Learn More <FaArrowRight />
                    </Link>
                  </div>
                </div>
              </Col>
            ))}
            <Col lg={12}>
              <div className="space18" />
              <div className="btn-area1 text-center">
                <Link href="/blogs" className="vl-btn2">
                  Read More Blog And News <FaArrowRight className="fa-solid" />
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Blog
