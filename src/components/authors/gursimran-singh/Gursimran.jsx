import blog1 from 'public/assets/img/all-images/blogs/Marketing-consultant-for-startups-2025.jpg';
import blog2 from 'public/assets/img/all-images/blogs/Purpose-Driven-Branding-Brands-With-Values-2025.jpg';
import blog3 from 'public/assets/img/all-images/blogs/Short-Form-Video-Vs-Ai-Podcasts-Roi-Marketing-Consulting.jpg';
import blog4 from 'public/assets/img/all-images/blogs/Seo-for-multi-channel-marketing.png';
import blog5 from 'public/assets/img/all-images/blogs/Voice-search-optimization-for-global-brands.png';
import blog6 from 'public/assets/img/all-images/blogs/Fomo-marketing-examples-and-strategies-2025.png';
import blog7 from 'public/assets/img/all-images/blogs/Api-first-design-machine-learning-modern-web-architecture.png';
import blog8 from 'public/assets/img/all-images/blogs/Immersive-tech-ar-vr-marketing-digital-branding.jpg';
import calender3 from 'public/assets/img/icons/calender3.svg';
import user1 from 'public/assets/img/icons/user1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
// import Pagination from '@/pages/components/Pagination';

const blog = [
  { image: blog8, date: '15 December 2025', auth: 'Gursimran Singh', authorSlug: 'gursimran-singh', title: 'Immersive Tech (AR/VR) Meets Marketing: Build Experience-Driven Brands', slug:'immersive-tech-ar-vr-marketing-digital-branding' },
  { image: blog7, date: '24 November 2025', auth: 'Gursimran Singh', authorSlug: 'gursimran-singh', title: 'API-First Design + Machine Learning: The Combo That Will Future-Proof Every Digital Platform in 2025', slug:'api-first-design-machine-learning-modern-web-architecture' },
  { image: blog6, date: '17 November 2025', auth: 'Gursimran Singh', authorSlug: 'gursimran-singh', title: '10 FOMO Marketing Strategies You Must Try in 2025', slug:'fomo-marketing-examples-and-strategies-2025' },
  { image: blog5, date: '12 November 2025', auth: 'Gursimran Singh', authorSlug: 'gursimran-singh', title: 'Voice Search Optimization: New SEO Frontier for Global Brands', slug:'voice-search-optimization-for-global-brands' },
  { image: blog4, date: '07 November 2025', auth: 'Gursimran Singh', authorSlug: 'gursimran-singh', title: 'SEO for Multi-Channel Marketing: Connect Content, Social & Search', slug:'seo-for-multi-channel-marketing' },
  { image: blog3, date: '16 October 2025', auth: 'Gursimran Singh', authorSlug: 'gursimran-singh', title: 'Short-Form Video VS AI Podcasts: Which Content Gives 800%+ ROI for Agencies?', slug:'short-form-video-vs-ai-podcasts-roi-marketing-consulting' },
  { image: blog2, date: '01 October 2025', auth: 'Gursimran Singh', authorSlug: 'gursimran-singh', title: 'Purpose-Driven Branding: How “Brands with Values” Are Dominating Global Markets', slug:'purpose-driven-branding-brands-with-values-2025' },
  { image: blog1, date: '01 September 2025', auth: 'Gursimran Singh', authorSlug: 'gursimran-singh', title: 'Why Startups Need Marketing Technology Consultants in 2025', slug:'marketing-consultant-for-startups-2025' },
]

const Gursimran = () => {
  return (
    <>
      <div className="vl-blog-v1-area sp5">
        <Container>
          <Row>
            <Col lg={12}>
              <Row>
                {blog.map((item, idx) => (
                  <Col lg={4} md={6} key={idx}>
                    <div className="vl-blog-1-item">
                      <div className="vl-blog-1-thumb image-anime">
                        <Image src={item.image} alt="Author Image" />
                      </div>
                      <div className="vl-blog-1-content">
                        <div className="vl-blog-meta">
                          <ul className="p-0 m-0">
                            <li>
                              <Link href="">
                                <Image src={calender3} alt="Calender" /> {item.date} 
                              </Link><span> |&nbsp;</span>
                            </li>
                            <li>
                              <Link href={`/authors/${item.authorSlug}`}>
                                  <Image src={user1} alt="Author Icon" /> {item.auth} 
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
                {/* <Pagination /> */}
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Gursimran
