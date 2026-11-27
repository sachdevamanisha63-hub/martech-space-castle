'use client';

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
  FiBookOpen, FiCpu, FiCompass, FiBriefcase,
  FiUsers, FiTrendingUp, FiMessageSquare, FiAward,
  FiSmile, FiTarget
} from 'react-icons/fi';

const cultureData = [
  {
    number: '01',
    title: 'Learn Beyond Your Role',
    desc: 'From day one, no matter your starting position, you will have access to the Marketing, Technology, Strategy, Automation, Branding, and Growth aspects of our business. We support curiosity and realize that the best professionals are those who never stop learning.',
    icon: <FiBookOpen />,
    themeClass: 'theme-blue'
  },
  {
    number: '02',
    title: 'Ideas Matter More Than Titles',
    desc: 'The best ideas can come from anybody. Whether you are an intern or a leader on a team, we encourage your creativity and the input of others.',
    icon: <FiCpu />,
    themeClass: 'theme-teal'
  },
  {
    number: '03',
    title: 'Real Work, Real Impact',
    desc: 'From day one, you will be working on project opportunities that help solve real business problems. You will not be sitting in a folder—you will be making a difference to our clients and helping them grow their businesses.',
    icon: <FiBriefcase />,
    themeClass: 'theme-magenta'
  },
  {
    number: '04',
    title: 'Growth Is Part of the Job',
    desc: 'Through mentorship, experiential learning, and challenging projects, we want to propel you to develop your skills and grow on a daily basis.',
    icon: <FiTrendingUp />,
    themeClass: 'theme-blue'
  },
  {
    number: '05',
    title: 'Collaboration Over Competition',
    desc: 'We win together. All elements of our business model (sharing knowledge, supporting one another, developing solutions collectively) require collaboration and collective efforts; therefore, it is vital that we work with each other.',
    icon: <FiUsers />,
    themeClass: 'theme-teal'
  },
  {
    number: '06',
    title: 'Built for Innovators',
    desc: 'Experimentation, technology, and new ideas are part of who we are. You will love solving problems through an innovative mindset, finding new opportunities through experimentation and challenging existing assumptions.',
    icon: <FiCompass />,
    themeClass: 'theme-magenta'
  },
  {
    number: '07',
    title: 'Your Voice Shapes Our Future',
    desc: 'We dont just see open communication as a policy; it is part of our everyday culture. We promote honest discussions with each other, constructive feedback, and sharing suggestions to improve our workplace and developments.',
    icon: <FiMessageSquare />,
    themeClass: 'theme-blue'
  },
  {
    number: '08',
    title: 'Celebrate Every Milestone',
    desc: 'Be it a successfully completed Project, Individual Award Recognition (i.e. being recognized by your peers), Team Outing, or Celebratory Outing. When you celebrate success collectively, it makes the success even that much sweeter!',
    icon: <FiAward />,
    themeClass: 'theme-teal'
  },
  {
    number: '09',
    title: ' Work Hard, Enjoy Harder',
    desc: 'Meeting schedules and meeting goals is important, but so are having fun, bonding with each other as a team, and making cool memories. We create an environment where you can be productive and enjoy yourself at the same time!',
    icon: <FiSmile />,
    themeClass: 'theme-magenta'
  },
  {
    number: '10',
    title: 'Dream Bigger Every Day',
    desc: 'We are ambitious thinkers with a commitment to continuous growth and improvement. If you want to positively impact others and build something special, you will find plenty of opportunities for continued development here at Martech Space Castle.',
    icon: <FiTarget />,
    themeClass: 'theme-blue'
  }
];

const Hiring2 = () => {
  return (
    <section className="culture-timeline-section sp5">
      <div className="decor-blur-bg" />
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="culture-title-block text-center heading7">
              <span className="culture-sub-tag">Inside Our Walls & Values</span>
              <div className="space20" />
              <h2>A Culture Built for Growth, Innovation & Impact</h2>
              <div className="space16" />
              <p>
                At Martech Space Castle, we build not just teams, but communities of ambitious individuals who learn, innovate, and grow together through these unique aspects:
              </p>
              <div className="space60" />
            </div>
          </Col>
        </Row>

        <div className="timeline-wrapper">
          <div className="timeline-center-line" />

          {cultureData.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={index}
                className={`timeline-row-item ${isEven ? 'left-aligned' : 'right-aligned'} ${item.themeClass}`}
                data-aos={isEven ? "fade-right" : "fade-left"}
                data-aos-duration="800">
                <div className="timeline-dot-marker">
                  <span className="dot-inner" />
                </div>
                <div className="timeline-card-wrapper">
                  <div className="timeline-card-inner">
                    <div className="card-top-header">
                      <div className="icon-title-flex">
                        <div className="icon-badge">
                          {item.icon}
                        </div>
                        <h3>{item.title}</h3>
                      </div>
                      <div className="numeric-indicator">{item.number}</div>
                    </div>
                    <div className="space16" />
                    <div className="card-body-text">
                      <p>{item.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Hiring2;