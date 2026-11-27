'use client';
import {Accordion,AccordionBody,AccordionHeader,AccordionItem,Col,Container,Row,TabContainer,TabContent,TabPane,} from 'react-bootstrap';

const faq = [
  {
    question: 'Do I need an in-house technical or marketing team to become a partner?',
    answer:
      'No, the partnership aims to enhance your capabilities. You can leverage our team of experts to deliver additional services or undertake more complex projects that go beyond your expertise.',
  },
  {
    question: 'What services can I offer through the partnership?',
    answer:
      'You can extend your offering with digital marketing, SEO, AI SEO, AEO, GEO, PPC, social media, branding, website and software development, CRM and automation solutions.',
  },
];

const faq1 = [
  {
    question: 'Can the partnership be customised to our business model?',
    answer:
      'Yes, partnership structures can be designed according to your market, capabilities, clients, service portfolio and how you prefer to work with your clients.',
  },
  {
    question: 'How can becoming a Channel Partner help my business grow?',
    answer:
      'Such options help you expand your services, embrace new opportunities, and reduce the urgency of building additional teams. This opportunity helps to boost client retention and open up new revenue opportunities.',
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
                  <h2>Got Questions? We’ve Got Answers</h2>
                </div>
              </Col>
            </Row>

            <Row>
              <Col lg={12}>
                <div className="faq-widget-area">
                  <div className="space48" />
                  <TabContent id="pills-tabContent">
                    <TabPane
                      eventKey="All"
                      id="pills-home-tab"
                      className="active show fade"
                    >
                      <div className="faq-section-area">
                        <Row>
                          <Col lg={6}>
                            <div className="accordian-area">
                              <Accordion
                                defaultActiveKey={'1'}
                                id="accordionExample"
                              >
                                {faq.map((item, idx) => (
                                  <AccordionItem
                                    key={idx}
                                    eventKey={`${idx + 1}`}
                                    style={{
                                      marginBottom: '20px',
                                    }}
                                  >
                                    <AccordionHeader as={'h2'}>
                                      {item.question}
                                    </AccordionHeader>

                                    <AccordionBody>
                                      <p>{item.answer}</p>
                                    </AccordionBody>
                                  </AccordionItem>
                                ))}

                                <div className="space20" />
                              </Accordion>
                            </div>
                          </Col>

                          <Col lg={6}>
                            <div className="accordian-area">
                              <Accordion
                                defaultActiveKey={''}
                                id="accordionExample2"
                              >
                                {faq1.map((item, idx) => (
                                  <AccordionItem
                                    key={idx}
                                    eventKey={`${idx + 1}`}
                                    style={{
                                      marginBottom: '20px',
                                    }}
                                  >
                                    <AccordionHeader as={'h2'}>
                                      {item.question}
                                    </AccordionHeader>

                                    <AccordionBody>
                                      <p>{item.answer}</p>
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