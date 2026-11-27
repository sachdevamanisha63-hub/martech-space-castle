'use client';

import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Col, Container, Row, TabContainer, TabContent, TabPane } from 'react-bootstrap';

const faq = [
  {
    question: 'What training programs are offered at Martech Space Castle?',
    answer:
      'Martech Space Castle has career-focused training programs in Digital Marketing, Content Development, Web Development, Graphic Design, Personality Development, and Sales & Marketing, to allow learners to gain practical skills relevant to industry.',
  },
  {
    question: 'Is Martech Space Castle a professional training institute?',
    answer:
      'Yes, Martech Space Castle has a focus on practical learning, skill enhancement, and career advancement by providing industry-relevant training programs for individuals.',
  },
  {
    question: 'Who can join your skill development training programs?',
    answer:
      'Students, entry level employees, job applicants, those currently employed, business owners, or anyone who desires to hone their professional skills are eligible for enrollment in our skill development training program.',
  },
 
];

const faq1 = [
     {
    question: 'What will I learn in the Digital Marketing course?',
    answer:
      "The digital marketing courses will teach students Search Engine Optimisation (SEO), Social Media Marketing, Google Ads, Content Marketing, Email Marketing, Analysing Marketing Performance, and Marketing Techniques That Use Artificial Intelligence so that students can pursue employment opportunities related to digital marketing. ",
  },
  {
    question: 'How do personality development courses help career growth?',
    answer:
      'Personality development courses will develop learners communication skills, their confidence levels, how to lead others, demonstrating professional behaviour, how to prepare for interviews, etc. to enable them to function effectively within a work environment.',
  },

];

const Faqs = () => {
  return (
    <>
      <div className="faq-inner-section-area sp5">
        <Container>
          <TabContainer defaultActiveKey="All">
            <Row>
              <Col lg={7} className="m-auto">
                <div className="heading2 text-center space-margin60">
                  <h2>Frequently Asked Question</h2>
                </div>
              </Col>
            </Row>
            <Row>
              <Col lg={12}>
                <div className="faq-widget-area">
                  <div className="space48" />
                  <TabContent id="pills-tabContent">
                    <TabPane eventKey="All" id="pills-home-tab" className="active show fade">
                      <div className="faq-section-area">
                        <Row>
                          <Col lg={6}>
                            <div className="accordian-area">
                              <Accordion defaultActiveKey={'1'} id="accordionExample">
                                {faq.map((item, idx) => (
                                  <AccordionItem
                                    key={idx}
                                    eventKey={`${idx + 1}`}
                                    style={{
                                      marginBottom: '20px',
                                    }}
                                  >
                                    <AccordionHeader as={'h2'}>{item.question}</AccordionHeader>
                                    <AccordionBody>
                                      <p> {item.answer}</p>
                                    </AccordionBody>
                                  </AccordionItem>
                                ))}
                                <div className="space20" />
                              </Accordion>
                            </div>
                          </Col>
                          <Col lg={6}>
                            <div className="accordian-area">
                              <Accordion defaultActiveKey={''} id="accordionExample2">
                                {faq1.map((item, idx) => (
                                  <AccordionItem
                                    key={idx}
                                    eventKey={`${idx + 1}`}
                                    style={{
                                      marginBottom: '20px',
                                    }}
                                  >
                                    <AccordionHeader as={'h2'}>{item.question}</AccordionHeader>
                                    <AccordionBody>
                                      <p> {item.answer}</p>
                                    </AccordionBody>
                                  </AccordionItem>
                                ))}
                                <div className="space20" />
                              </Accordion>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </TabPane>
                  </TabContent>
                </div>
              </Col>
            </Row>
          </TabContainer>
        </Container>
      </div>
    </>
  );
};

export default Faqs;