import auth1 from 'public/assets/img/all-images/others/Martech-A.jpg';
import auth2 from 'public/assets/img/all-images/about/Best-It-Solution-470-X-480.png';
import auth3 from 'public/assets/img/all-images/others/Divya-Bansal.png';
// import calender3 from 'public/assets/img/icons/calender3.svg';
import user1 from 'public/assets/img/icons/user1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
// import { FaArrowRight } from 'react-icons/fa6';
// import Pagination from '@/pages/components/Pagination';

const blog = [
  { image: auth1, description: 'MarTech Space Castle', slug: 'martech-space-castle' },
  { image: auth2, description: 'Gursimran Singh', slug: 'gursimran-singh' },
  { image: auth3, description: 'Divya Bansal', slug: 'divya-bansal' },
]

const Auth = () => {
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
                        <h4 className="vl-blog-1-title">
                          <Link href={`/authors/${item.slug}`}> <Image src={user1} alt="Author Icon" /> {item.description}</Link>
                        </h4>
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

export default Auth
