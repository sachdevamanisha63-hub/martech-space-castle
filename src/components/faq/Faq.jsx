'use client';

import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Col, Container, Nav, NavItem, NavLink, Row, TabContainer, TabContent, TabPane } from 'react-bootstrap';
const tabContent = [
  { id: 'pills-home-tab', title: 'All' },
  { id: 'pills-profile-tab', title: 'Marketing Strategy Consultation' },
  { id: 'pills-contact-tab', title: 'Marketing Technology Consultation' },
  { id: 'pills-contact1-tab', title: 'Software & App Development' },
  // { id: 'pills-contact2-tab', title: 'Cloud Solution' },
  // { id: 'pills-contact3-tab', title: 'Data Protection' },
];
const faq = [
  {
    question: 'What does a marketing consultant do for startups locally?',
    answer:
      'A marketing consultant offers expert-driven solutions that go best for your brand. Throughout their experience they develop the expertise and guide business owners about strategic planning, location based marketing and digital tools. They can help you achieve several milestones like curating a strong google presence and running insightful ad campaigns and make the most of your investment.',
  },
  {
    question: 'How do marketing consulting firms help in digital growth?',
    answer:
      'Marketing consulting firms help you to grow effectively, efficiently and consistently in this dynamic digital escape. They will help you build a strong online presence by simplifying the customer journey. Their expert team guides you about the right steps you should take according to your brands unique requirements. Fuel up your digital expansion with smart, affordable solutions and expert guidance offered by your Martech consultants. ',
  },
  {
    question: 'How do brand consulting firms build a new brand identity?',
    answer:
      'Brand consultancy firms can help you to uplift your marketing game exponentially. From brand story, voice and tone to the visual language they emphasise on all to align with the core of your brand including mission, vision, audience behaviour and market positioning. They immunise the DNA of your brand to maximise your brands overall expression to the end users or target audience.',
  },
  {
    question: 'Why do startups need a marketing consultant?',
    answer:
      'The best thing about startups is that they are full of passion, innovative ideas and potential to grow as a Unicorn business. Marketing Consultants brings in the expertise, strategic thinking and roadmap for growth. They cut through the noise and offer suggestions to prevent costly trial-and-error mistakes. Their futuristic perspectives save you from extra costs and challenges.',
  },
  {
    question: 'How can startups build a strong brand from scratch?',
    answer:
      'Depending on luck is not sufficient to build a strong brand. First of all you should answer the most important question: Why does your brand exist? Once you define the why then you can proceed with emphasising on the messaging, visual identity and online presence. Always remember that consistency is the cornerstone. You can connect with a marketing and technology consultant, they will not only offer expert driven personalised solutions but they will also cut your costs.',
  },
  {
    question: 'What does a business marketing consultant do?',
    answer:
      'Business marketing consultants are your strategic growth architect. If you break down their role, they audit your existing marketing performance and curate an insightful report. Business marketing consultants also identify the gaps in targeting the right audience segment, messaging, developing a concise roadmap and guiding the execution by coordinating with in-house or agency teams. Collaborating with expert teams you can get the access to structure, systems and strategy that are very essential for a data-driven, goal-aligned engine for business expansion.',
  },
]

const faq1 = [
  {
    question: 'What is the difference between marketing and consulting services?',
    answer:
      'Marketing services are driven by the doers whereas Consulting services are driven by thinkers and planners. When it is about marketing services, execution is the key. It incorporates strategic campaigns, content curation, posting on social media, running ads and many more. When it is about the consulting services, it is about setting the clear direction. Expert consultants evaluate the current position of your business, identify the possible challenges, and build strategic plans for an effective execution. They ensure all your marketing efforts are falling in the right direction.',
  },
  {
    question: 'What’s the ROI of hiring a marketing and consulting firm?',
    answer:
      'If you are thinking that hiring a marketing and consulting firm will increase your cost, you are wrong! Connecting with expert marketing and technology consultants is your one time investment and the return on ROI will be:',
  },
  {
    question: 'Is it worth hiring a marketing consultant for a small local business?',
    answer:
      'Yes it is absolutely worth it to hire a marketing consultant for small scale local businesses. A marketing consultant with local expertise can help you focus on: 1.) Google Business Profile 2.) Geo-Targeted Ad Campaigns 3.) Curation Hyper-Local Content 4.) Encouraging Reviews & Referrals They help to boost in-store-visits and inquiries. ',
  },
  {
    question: 'What marketing strategies work best for small businesses?',
    answer:
      'Strategy curation is a custom process, it depends on various factors. Expert strategists focus on the brand requirements and recommend the solutions that fits well in their case. The best and most effective strategy for small scale companies or startups incorporates:',
  },
  {
    question: 'Are marketing consulting companies better than freelancers?',
    answer:
      'Well yes choosing marketing consulting companies over freelancers is more beneficial for startups and small scale businesses. Freelancers can execute the plan for you but the plan is supposed to be curated by you.  There will be a lack of planning, strategy and long term planning. If you hire a marketing consulting company you will get complete access to fully-fledged, strategic, competitive, insightful and futuristic brand building strategy along with appropriate marketing and technology solutions. They will tailor the solutions according to your brand. Highly recommended!',
  },
  {
    question: 'What are the best technology solutions for early-stage startups?',
    answer:
      'There are several technical solutions, which will work best for your brand depending on various factors and your brands unique requirements. Some of the best solutions recommended by experts include Website & CMS, CRM Tools, Project & Team Collaboration Tools, Cloud Hosting & Storage, Marketing automation platforms, Analytics, Tracking and many more. To identify which solution is the best for your brand, connect with marketing and technology experts.',
  },
]
const Faq = () => {
  return <>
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
                  <Nav as={'ul'} variant="pills" id="pills-tab" role="tablist">
                    {(tabContent || []).map((item, idx) => {
                    return <NavItem as={'li'} key={idx} role="presentation">
                          <NavLink as={'button'} id={item.id} eventKey={item.title} data-bs-toggle="pill" type="button" role="tab" aria-selected="true">
                            {item.title}
                          </NavLink>
                        </NavItem>;
                  })}
                  </Nav>
                  <div className="space48" />
                  <TabContent id="pills-tabContent">
                    {(tabContent || []).map((item, idx) => {
                    return <TabPane key={idx} eventKey={item.title} id={item.id} className="fade">
                          <div className="faq-section-area">
                            <Row>
                              <Col lg={6}>
                                <div className="accordian-area">
                                  <Accordion defaultActiveKey={'1'} id="accordionExample">
                                    {faq.map((item, idx) => <AccordionItem key={idx} eventKey={`${idx + 1}`} style={{
                                  marginBottom: '20px'
                                }}>
                                        <AccordionHeader as={'h2'}>{item.question}</AccordionHeader>
                                        <AccordionBody>
                                          <p> {item.answer}</p>
                                        </AccordionBody>
                                      </AccordionItem>)}
                                    <div className="space20" />
                                  </Accordion>
                                </div>
                              </Col>
                              <Col lg={6}>
                                <div className="accordian-area">
                                  <Accordion defaultActiveKey={'3'} id="accordionExample2">
                                    {faq1.map((item, idx) => <AccordionItem key={idx} eventKey={`${idx + 1}`} style={{
                                  marginBottom: '20px'
                                }}>
                                        <AccordionHeader as={'h2'}>{item.question}</AccordionHeader>
                                        <AccordionBody>
                                          <p> {item.answer}</p>
                                        </AccordionBody>
                                      </AccordionItem>)}
                                    <div className="space20" />
                                  </Accordion>
                                </div>
                              </Col>
                            </Row>
                          </div>
                        </TabPane>;
                  })}
                  </TabContent>
                </div>
              </Col>
            </Row>
          </TabContainer>
        </Container>
      </div>
    </>;
};
export default Faq;