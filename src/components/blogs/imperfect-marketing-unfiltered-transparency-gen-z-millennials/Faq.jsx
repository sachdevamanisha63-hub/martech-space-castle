"use client";

import React from "react";
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  AccordionItem,
  Col,
  Container,
  Row,
} from "react-bootstrap";
import Link from 'next/link';

const faq = [
  {
    question: "1. Which brands do this best?",
    answer: (
  <>
    Many brands are leading the market by incorporating this approach. Some of the top performers are Patagonia, Gymshark, Glossier
    <Link className="auth-plink" href="https://www.starbucks.com/"> Starbucks </Link>, and 
    <Link className="auth-plink" href="https://www.nike.com/"> Nike </Link>. 
    They all maintain transparency and be as real as they can.
  </>
),

  },
  {
    question: "2. How risky is unfiltered transparency for marketers?",
    answer:
      "Risk is surely there but “Your not facing it attitude” increases the risk! If you avoid tough conversations or missteps you might not get a chance to grow ever. If you display vulnerability and honesty your brand will be rewarded by the potential customers.",
  },
  {
    question: "3. Does imperfect content work for B2B marketing?",
    answer:
      "Yes, it works great for B2B marketing. In these crowded and overloaded markets, if you are getting a chance to stand out and eliminate skepticism, make the most of it.",
  },
  {
    question: "4. What platforms drive the greatest engagement with imperfect marketing?",
    answer:
      "There are so many platforms and formats that align well with this strategy. Some of them are TikTok, Instagram Stories, YouTube Shorts, Snapchat, along with various live-streaming platforms.",
  },
  {
    question: "5. Is there a “too real” threshold?",
    answer:
      "Definitely—oversharing or seeming incompetent can backfire. The sweet spot is sharing growth, lessons learned, and inviting audience participation. Authenticity means honest improvement, not dwelling on unresolved shortcomings.",
  },
];

const Faq = () => {
  return (
    <>
    <div className="faq-inner-section-area">
      <Container>
        <Row>
          <Col lg={12} className="m-auto">
            <div className="heading2 space-margin60">
              <h2>Frequently Asked Questions</h2>
            </div>
          </Col>
        </Row>

        <Row>
          <Col lg={12}>
            <div className="accordian-area">
              <Accordion defaultActiveKey={"1"} id="accordionExample">
                {faq.map((qna, idx) => (
                  <AccordionItem key={idx} eventKey={`${idx + 1}`} style={{ marginBottom: 0 }}>
                    <AccordionHeader as="h2">{qna.question}</AccordionHeader>
                    <AccordionBody>
                      <p>{qna.answer}</p>
                    </AccordionBody>
                  </AccordionItem>
                ))}
                <div className="space20" />
              </Accordion>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  </>
  )
}

export default Faq