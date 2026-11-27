'use client';

import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Col, Container, Row, TabContainer, TabContent, TabPane } from 'react-bootstrap';

const faq = [
  {
  question: 'Who is this Sales & Business Development Program for?',
  answer: 'If you want to develop strong sales, business development, communication, and corporate skills, this is the right course for you. This program is specifically built for students enrolled in a university, recent graduates, employed individuals looking to improve their existing skill sets, entrepreneurs, and anyone interested in developing their overall professional skills in the workplace.',
},
  {
    question: 'Do I need prior sales experience to join?',
    answer:
      'Absolutely not! This Sales/Business Development program starts with the fundamentals, and progresses to advanced sales/business development, consultative sales, CRM, analytics, and leadership skills, making it ideal for beginners and experienced individuals.',
  },
 
];

const faq1 = [
     {
    question: 'Will I get practical learning and project experience?',
    answer:
      "Absolutely! You will perform practical assignments, complete business case studies, participate in various industry-based projects, present projects, and simulate working in the business environment to help develop practical skills and confidence in the workplace.",
  },
  {
    question: 'What career opportunities can I pursue after completing the program?',
    answer:
      'After completing the course through this Sales/Business Development Program, you can pursue jobs such as: Business Development Executive, Sales Executive, Client Relationship Manager, Account Executive, Customer Success Associate, Business Consultant, and all available positions in corporate sales and business development.',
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