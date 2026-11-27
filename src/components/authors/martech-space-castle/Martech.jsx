import blog1 from 'public/assets/img/all-images/blogs/Martech-consulting-for-small-businesses.jpg';
import blog2 from 'public/assets/img/all-images/blogs/Community-Driven-Content-Tribe-Economy-For-Marketers.jpg';
import blog3 from 'public/assets/img/all-images/blogs/Social-media-plan-that-actually-works.png';
import blog4 from 'public/assets/img/all-images/blogs/Personalized-video-marketing-ai-engagement-2025.png';
import blog5 from 'public/assets/img/all-images/blogs/Ai-chatbots-to-static-websites-digital-future-2025.png';
import blog6 from 'public/assets/img/all-images/blogs/Blockchain-future-web-development.png';
import blog7 from 'public/assets/img/all-images/blogs/Whatsapp-marketing-2026-local-businesses-india.jpg';
import calender3 from 'public/assets/img/icons/calender3.svg';
import user1 from 'public/assets/img/icons/user1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
// import Pagination from '@/pages/components/Pagination';

const blog = [
  { image: blog7, date: '22 December 2025', auth: 'MarTech SC', authorSlug: 'martech-space-castle', title: 'WhatsApp Marketing 2026: The Ultimate Strategy for Local Businesses in India', slug:'whatsapp-marketing-2026-local-businesses-india' },
  { image: blog6, date: '05 December 2025', auth: 'MarTech SC', authorSlug: 'martech-space-castle', title: 'Blockchain-Powered Apps: Securing Web Development Beyond 2025', slug:'blockchain-future-web-development' },
  { image: blog5, date: '26 November 2025', auth: 'MarTech SC', authorSlug: 'martech-space-castle', title: 'AI Chatbots to Static Websites: What’s Next for Digital in 2025?', slug:'ai-chatbots-to-static-websites-digital-future-2025' },
  { image: blog4, date: '19 November 2025', auth: 'MarTech SC', authorSlug: 'martech-space-castle', title: 'Personalized Video Marketing: Boost Engagement Like Never Before', slug:'personalized-video-marketing-ai-engagement-2025' },
  { image: blog3, date: '05 November 2025', auth: 'MarTech SC', authorSlug: 'martech-space-castle', title: 'Stop Posting Randomly: Build a Social Media Plan That Actually Works', slug:'social-media-plan-that-actually-works' },
  { image: blog2, date: '28 October  2025', auth: 'MarTech SC', authorSlug: 'martech-space-castle', title: 'Community-Driven Content: The New “Tribe” Economy for Marketers', slug:'community-driven-content-tribe-economy-for-marketers' },
  { image: blog1, date: '05 September 2025', auth: 'MarTech SC', authorSlug: 'martech-space-castle', title: 'How Martech Consulting Helps Small Businesses Compete Like Big Brands', slug:'martech-consulting-for-small-businesses' },
]

const Martech = () => {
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

export default Martech
