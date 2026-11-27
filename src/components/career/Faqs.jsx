'use client';

import { Accordion, AccordionBody, AccordionHeader, AccordionItem, Col, Container, Row, TabContainer, TabContent, TabPane } from 'react-bootstrap';

const faq = [
  {
    question: 'What makes Martech Space Castle different from other training institutes?',
    answer:
      'At Martech Space Castle, we focus on hands-on learning through industry relevant training and skill development. As a professional training institute, we assist students with obtaining practical experience and the necessary confidence to be successful in their careers.',
  },
  {
    question: 'Who can join the courses at Martech Space Castle?',
    answer:
      'We offer structured courses for students, graduates, job seekers, employed professionals, freelance workers and entrepreneurs who are interested in enhancing their skills through skill building and hands-on learning.',
  },
  {
    question: 'What types of job oriented courses do you offer?',
    answer:
      'Our job oriented training courses include Digital Marketing, Content Creation, Graphic Design, Web Development, and Personality Development along with Sales Marketing. The goal of all of our learning courses is to prepare learners with practical skills for future employment.',
  },
  {
    question: 'Why is skill development important for career growth?',
    answer:
      "Upon completion of our learning courses, individuals will be able to develop the skills necessary to remain competitive in today's changing job market. The knowledge associated with acquiring practical and in-demand skills will improve an individual's confidence to succeed in securing future employment.",
  },
  {
    question: 'Is Martech Space Castle a skill development institute?',
    answer:
      'Martech Space Castle is a skill development institute focused on helping individuals & business owners receive technical training (efficacy) and practical knowledge (efficiency) from the industry through the use of qualified trainers.',
  },
];

const faq1 = [
  {
    question: 'Do your courses include practical training?',
    answer:
      'Indeed, our learning courses consist of an integrated approach, meaning that we integrate practical training with theory through the completion of written and practical assignments, as well as real-world applications.',
  },
  {
    question: 'How can career development courses help me?',
    answer:
      'In addition to general knowledge and training in your selected field, the learning courses offered by Martech Space Castle help in career development, development of advanced communication abilities, development of advanced problem solving abilities and overall advanced knowledge about the various facets of that industry.',
  },
  {
    question: 'Are the courses suitable for beginners?',
    answer:
      'Yes. Both new learners and those with prior experience can benefit from the various programs we offer. With step-by-step guidance, each student will be able to learn and advance at their own pace.',
  },
  {
    question: 'How do professional training institutes help students become industry-ready?',
    answer:
      'Quality professional training centers help to bridge the gap between academic education and the market by providing lots of hands-on experience, guidance from knowledgeable instructors, and exposure to current, relevant conditions in the workforce.',
  },
  {
    question: 'Which is the best institute for skill development and career-focused learning in Tricity?',
    answer:
      "An effective program will provide students with solid hands-on experience, high-quality instructors, a curriculum that is aligned with market needs, and ample opportunity for the students' career advancement. Martech Space Castle will provide all of these necessary components in order to equip learners for a prosperous career.",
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