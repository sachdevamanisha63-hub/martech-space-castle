import React from "react";
import { Container } from "react-bootstrap";

const Channel3 = () => {
  return (
    <section className="channel3Section">
      <div className="channel3GlowOne" />
      <div className="channel3GlowTwo" />

      <Container className="channel3Container">
        <div className="channel3Head">
          <span className="channel3Eyebrow">Why Partner With Us</span>
          <h2 className="channel3Heading">
           We Turn Your Vision Into 
            <br />
            <span>Digital Capabilities</span>
          </h2>
        </div>

        <div className="channel3TextCol">
          <p className="channel3Intro">
            Martech Space Castle is both a marketing and technology
            partner geared towards assisting budding businesses to expand
            their potential and transform digital opportunities into
            measurable growth and tangible results.
          </p>
          <p className="channel3Intro">
            From strategic digital marketing techniques and AI-powered
            search to unmatched technology, automation, and development
            solutions, we offer everything under one roof.
          </p>
          <p className="channel3Intro">
            Through our vast Global Channel Partner Network, we work
            hand-in-hand with agencies, consultants, and enterprises to
            extend their service offerings and provide effective
            solutions to meet evolving client requirements.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default Channel3;