import icon1 from "public/assets/img/icons/service-icon1.svg";
import icon2 from "public/assets/img/icons/service-icon2.svg";
import icon3 from "public/assets/img/icons/service-icon3.svg";
import icon4 from "public/assets/img/icons/service-icon4.svg";
import icon5 from "public/assets/img/icons/service-icon5.svg";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { FaArrowRight } from "react-icons/fa6";

const service = [
  {
    image: icon1,
    title: "Industry-Focused Training",
    dec: "Learn skills that employers actually hire for! Skills like Digital Marketing & Sales Marketing, Content Creation, Graphic Design, Web Development, & Personal Development require real-world learning.",
    number: 1,
  },
  {
    image: icon2,
    title: "Hands-On Practical Learning",
    dec: "Learn by doing actual work through assignments, projects, and practical exercises. At the end of your training, you will be confident to work in a real environment.",
    number: 2,
  },
  {
    image: icon3,
    title: "Career-Ready Skill Development",
    dec: "Learn the skills that help you grow in today’s job market. Along with technical skills, you will develop communication skills that will increase your chances of becoming successful.",
    number: 3,
  },
  {
    image: icon4,
    title: "Expert Mentorship & Guidance",
    dec: "Learn from experienced trainers one-on-one to master current industry trends. You get important insights about how employers are evaluating potential new employees.",
    number: 4,
  },
  {
    image: icon5,
    title: "Build Confidence & Stand Out",
    dec: "Create an impressive portfolio, establish an excellent professional presence, and enhance your ability to solve problems. Set yourself apart by learning best skills and exposure from our professional training institute.",
    number: 5,
  },
];
const Career2 = () => {
  return (
    <>
      <div className="service1-section-area sp5">
        <Container>
          <Row>
            <Col lg={12} md={12}>
              <div className="about6-header heading7 bg-heading">
                <h2 className="text-anime-style-3">
                  Start Strong with Martech Space Castle Internships
                </h2>
                <div className="space50" />
              </div>
            </Col>
          </Row>
          <Row>
            {service.map((item, idx) => (
              <Col
                lg={4}
                md={6}
                key={idx}
                data-aos="zoom-in"
                data-aos-duration={800 + idx * 100}
              >
                <div className="service1-boxarea">
                  <div className="icons">
                    <Image src={item.image} alt="Service Icon" />
                  </div>
                  <div className="arrow">
                    <Link href="/">
                      <FaArrowRight />
                    </Link>
                  </div>
                  <div className="space24" />
                  <Link href="/">{item.title}</Link>
                  <div className="space16" />
                  <p>{item.dec}</p>
                  <div className="space24" />
                  <h5>0{item.number}</h5>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Career2;
