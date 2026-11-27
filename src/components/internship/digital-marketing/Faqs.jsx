'use client';

import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Col, Container, Row, TabContainer, TabContent, TabPane } from 'react-bootstrap';

const faq = [
  {
    question: 'Who can join the Digital Marketing Program?',
    answer:
      'The Digital Marketing Program is a perfect fit for anyone looking at pursuing a career, whether they are new to digital marketing or already have some experience in the industry: students, recent graduates, working professionals, entrepreneurs or freelancers.',
  },
  {
    question: 'What skills will I learn during this 6-month program?',
    answer:
      'The Digital Marketing Program will equip you with practical skills through hands-on training in Digital Marketing Fundamentals, Content Writing, Social Media Marketing, Canva Design, Search Engine Optimization (SEO), Website Management, Google Ads, Meta Ads (Facebook Ads), AI Tools for Marketing, Analytics, Campaign Planning and Execution of Live Projects. ',
  },
 
];

const faq1 = [
     {
    question: 'Does the program include practical training and live projects?',
    answer:
      "Yes, the main component of the curriculum at Ignite Digital Marketing Program is to have students learn through practical experience. Each month includes assignments, case studies, and hands-on exercises, with the final month focused on executing real-world marketing projects.",
  },
  {
    question: 'Will I receive career support after completing the program?',
    answer:
      'Absolutely! Students are provided with portfolio building guidance, resume building assistance, interview coaching, and job placement support, so they can confidently pursue opportunities for employment or creating their own freelance or business career in Digital Marketing.',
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