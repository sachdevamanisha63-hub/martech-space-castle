import tes1 from 'public/assets/img/all-images/testimonial/A2A-Icon.png';
import tes2 from 'public/assets/img/all-images/testimonial/B-Aesthetico-Icon.png';
import tes3 from 'public/assets/img/all-images/testimonial/Milestone-World-Icon.png';
import tes4 from 'public/assets/img/all-images/testimonial/Franco-Lease-Icon.png';
import tes5 from 'public/assets/img/all-images/testimonial/Theronation-Healthcare-Icon.png';
import tes6 from 'public/assets/img/all-images/testimonial/Headway-Properties-Icon.png';
import element40 from 'public/assets/img/elements/elements40.png';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa6';
// import Pagination from '@/app/(pages)/components/Pagination';

const about = [
  {
    image: tes2,
    name: 'B-Aesthetico',
    role: 'Cosmetics & Beauty Products',
    description:
      'Has provided us on with top-notch IT services. Their solutions are tailored to our business, &amp; their ongoing support is second to none. We’ve seen significant improvements in our productivity and.',
  },
  {
    image: tes4,
    name: 'Franco Lease',
    role: 'Franchise Business',
    description:
      'Great work team! Thank you for curating the website with so much precision and perfection. The poem you crafted for the motivational video describes our message well, loved the idea. Highly recommended!',
  },
  {
    image: tes3,
    name: 'Milestone World',
    role: 'Real Estate',
    description:
      'Nice work team! The Logo is really impressive and the website you crafted is exactly the same as I was looking for. Well-structured content with minimalistic design, highly recommended!',
  },
  {
    image: tes1,
    name: 'Accounts 2 Arun',
    role: 'Financial Accounting',
    description:
      'I got a stunning website exactly the way I wanted - with utmost professionalism and quality content. I believe it will elevate our digital credibility. Thank you Martech Space Castle, Highly Recommended!',
  },
  {
    image: tes6,
    name: 'Headway Properties',
    role: 'Real Estate',
    description:
      'Thank you team, for designing such an intuitive, professional and project focussed website just the way we imagined. It is not only a website but also a platform that builds an empire of ease and credibility.',
  },
  {
    image: tes5,
    name: 'Theronation Healthcare',
    role: ' Health Care',
    description:
      'We honestly had no clue where to begin online — but MarTech Space Castle made it all feel so easy. They built us a clean, trustworthy website, fixed up our Google presence, and their ads are already bringing in real patients. It genuinely feels like they’re part of our team!',
  },
];
const Blog = () => {
  return <>
    <div className="testimonial-inner-section sp5">
      <Container>
        <Row>
          {about.map((item, idx) => <Col lg={4} md={6} key={idx}>
            <div className="testimonial-review-box">
              <div className="man-text">
                <div className="man">
                  <Image src={item.image} alt="Testimonial Logo Images" />
                </div>
                <div className="text">
                  <Link href="/">{item.name}</Link>
                  <div className="space12" />
                  <p>{item.role}</p>
                </div>
              </div>
              <div className="space24" />
              <p>“{item.description}”</p>
              <div className="space24" />
              <div className="logo-area">
                <Image src={element40} alt="Element" />
                <ul className="p-0 d-inline-flex gap-1 m-0">
                  <li>
                    <FaStar className="fa-solid" />
                  </li>
                  <li>
                    <FaStar className="fa-solid" />
                  </li>
                  <li>
                    <FaStar className="fa-solid" />
                  </li>
                  <li>
                    <FaStar className="fa-solid" />
                  </li>
                  <li>
                    <FaStar className="fa-solid" />
                  </li>
                </ul>
              </div>
            </div>
          </Col>)}

          {/* <Pagination /> */}
        </Row>
      </Container>
    </div>
  </>;
};
export default Blog;