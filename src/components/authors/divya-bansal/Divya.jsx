import blog1 from 'public/assets/img/all-images/blogs/Roi-of-marketing-consultant.jpg';
import blog2 from 'public/assets/img/all-images/blogs/Eeat-User-Intent-Google-Navboost-Seo-2025.jpg';
import blog3 from 'public/assets/img/all-images/blogs/Imperfect-Marketing-Unfiltered-Transparency-Gen-Z-Millennials.jpg';
import blog4 from 'public/assets/img/all-images/blogs/Go-viral-2025-tiktok-reels-algorithm-secrets.png';
import blog5 from 'public/assets/img/all-images/blogs/Interactive-content-short-form-videos-2025.png';
import blog6 from 'public/assets/img/all-images/blogs/Voice-ui-iot-digital-experiences-2025.png';
import blog7 from 'public/assets/img/all-images/blogs/Ai-vs-human-creativity-marketing-2025.png';
import blog8 from 'public/assets/img/all-images/blogs/AI-era-eeat-content-that-ranks.jpg';
import blog9 from 'public/assets/img/all-images/blogs/Social-commerce-live-shopping-2025.jpg';
import calender3 from 'public/assets/img/icons/calender3.svg';
import user1 from 'public/assets/img/icons/user1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
// import Pagination from '@/pages/components/Pagination';

const blog = [
  { image: blog9, date: '10 December 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'Social Commerce & Live Shopping: How Brands Sell in 2025', slug:'social-commerce-live-shopping-2025' },
  { image: blog8, date: '02 December 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'Building Trust in the AI Era: Authority, E-E-A-T & Content That Ranks', slug:'ai-era-eeat-content-that-ranks' },
  { image: blog7, date: '21 November 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'AI vs Human Creativity: Who Wins the Marketing Battle?', slug:'ai-vs-human-creativity-marketing-2025' },
  { image: blog6, date: '14 November 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'Voice UI & IoT: Building Seamless Digital Experiences for 2025', slug:'voice-ui-iot-digital-experiences-2025' },
  { image: blog5, date: '10 November 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'Interactive Content + Short-Form Videos: 2025’s Viral Growth Formula', slug:'interactive-content-short-form-videos-2025' },
  { image: blog4, date: '03 November 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'Go Viral in 2025: TikTok & Reels Algorithm Secrets You Need to Know', slug:'go-viral-2025-tiktok-reels-algorithm-secrets' },
  { image: blog3, date: '07 October 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'Imperfect Marketing: Why Unfiltered Transparency Is a Magnet for Gen Z and Millennials', slug:'imperfect-marketing-unfiltered-transparency-gen-z-millennials' },
  { image: blog2, date: '25 September 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'E-E-A-T, User Intent & Googles Navboost: Ranking Faster Without “Exact Match” Keywords', slug:'eeat-user-intent-google-navboost-seo-2025' },
  { image: blog1, date: '10 September 2025', auth: 'Divya Bansal', authorSlug: 'divya-bansal', title: 'The ROI of a Marketing Consultant for Small Businesses: Is It Worth It?', slug:'roi-of-marketing-consultant' },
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
