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

const faq = [
  {
    question: "1. How can small businesses save money with the help of a marketing consultant?",
    answer:
      "Consultants prevent wasted ad spend and trial-and-error campaigns by identifying ineffective marketing channels, avoiding costly errors, and concentrating on high-ROI strategies.",
  },
  {
    question: "2. Is it less expensive to hire a marketing consultant than to have a team of marketers working for you?",
    answer:
      "Yes, for the most part. Employing a consultant gives you access to top-level expertise while removing overhead expenses like salaries, benefits, training, and software subscriptions.",
  },
  {
    question: "3. If I have a limited budget, can a marketing consultant help?",
    answer:
      "Of course. By concentrating only on tactics with the highest potential returns, a knowledgeable consultant can make the most of tight budgets and guarantee that every dollar is spent wisely.",
  },
  {
    question: "4. What are the intangible advantages of hiring a marketing consultant?",
    answer:
      "Beyond the numbers, you get clarity, decision-making confidence, less stress, and a more distinct brand identity—elements that aren't always quantifiable in the short term but are crucial for long-term success.",
  },
  {
    question: "5. Without a consultant, what is the biggest error small businesses make?",
    answer:
      "The most frequent error is launching marketing campaigns without a well-defined, data-supported plan, which results in lost growth prospects, inconsistent branding, and budget waste.",
  },
  {
    question: "6. Is it worthwhile for small businesses to hire a marketing consultant?",
    answer:
      "Absolutely, if carefully selected. The correct consultant can turn your marketing from a cost center into a source of income, with their fee representing a negligible portion of the profits they produce.",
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