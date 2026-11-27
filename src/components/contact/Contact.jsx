
import img2 from 'public/assets/img/all-images/others/contact2.png';
import mail2 from 'public/assets/img/icons/mail2.svg';
import phn2 from 'public/assets/img/icons/phn2.svg';
import logo1 from 'public/assets/img/icons/sub-logo1.svg';
import time2 from 'public/assets/img/icons/time2.svg';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
// import { useForm, Controller } from 'react-hook-form'
// import emailjs from '@emailjs/browser'
// import PhoneInput from 'react-phone-input-2'
// import 'react-phone-input-2/lib/style.css'
// import 'react-phone-input-2/lib/bootstrap.css'
import { Col, Container, Row } from 'react-bootstrap';
// import { FaArrowRight, } from 'react-icons/fa6';
import CallToActionForm from "@/src/forms/call-to-action-form";

const social = [
  {
    image: phn2,
    title: 'Phone',
    links: [
      { label: '+91 6239845962', url: 'tel:+6239845962' },
      // { label: '+91 79693-28400', url: 'tel:+917969328400' },
    ]
  },
  {
    image: mail2,
    title: 'Our Email',
    links: [
      { label: 'support@martechspacecastle.com', url: 'mailto:support@martechspacecastle.com' }
    ]
  },
  {
    image: time2,
    title: 'Office Address',
    links: [
      { label: 'Mohali Citi Center 2, 242-4th floor, F Block, Gmada Aerocity, Sahibzada Ajit Singh Nagar, Punjab 140306', url: 'https://maps.app.goo.gl/FQvphdpSXkEMVmpN8' } // optional — no link
    ]
  },
]

// type FormData = {
//   first_name: string;
//   last_name: string;
//   phone: string;
//   email: string;
//   service_type: string;
//   message: string;
// };

const Contact = () => {

  // const {
  //   register,
  //   handleSubmit,
  //   control,
  //   reset,
  //   formState: { errors, isSubmitSuccessful },
  // } = useForm<FormData>();

  // const onSubmit = (data: FormData) => {
  //   console.log('Form Data:', data);
  //   const templateParams = {
  //     first_name: data.first_name,
  //     last_name: data.last_name,
  //     phone: data.phone,
  //     email: data.email,
  //     service_type: data.service_type,
  //     message: data.message,
  //   };

  //   // emailjs
  //   //   .send('martech_lead', 'template_5q52ye3', templateParams, 'lSNRoTAwNXTuhRmOQ')
  //   //   .then(() => {
  //   //     reset();
  //   //     navigate('/thank-you');
  //   //     // alert('Message sent successfully!');
  //   //   })
  //   //   .catch((error) => {
  //   //     console.error('EmailJS Error:', error);
  //   //     alert('Failed to send message.');
  //   //   });
  // };


  return (
    <>
      <div className="contact-inner-area sp5">
        <Container>
          <Row>
            <Col lg={12} className="m-auto">
              <div className="heading7 text-center">
                <h5>
                  <span>
                    <Image src={logo1} alt="Logo" />
                  </span>
                  Have Questions? Reach Out!
                </h5>
                <div className="space20" />
                <h2>Invest Less, Grow More! </h2>
              </div>
              <div className="space40" />
              <Row>
                {social.map((item, idx) => (
                  <Col key={idx} lg={4} md={6}>
                    <div className="widget-contactbox">
                      <div className="icons">
                        <Image src={item.image} alt={item.title || 'icon'} />
                      </div>
                      <div className="content">
                        <h4>{item.title}</h4>

                        {item.links?.map((link, linkIdx) =>
                          link.url && (link.url.startsWith('http') || link.url.startsWith('mailto') || link.url.startsWith('tel')) ? (
                            <a
                              key={linkIdx}
                              href={link.url}
                              target={link.url.startsWith('http') ? '_blank' : '_self'}
                              rel="noopener noreferrer"
                              className="d-block"
                            >
                              {link.label}
                            </a>
                          ) : link.url ? (
                            <Link key={linkIdx} href={link.url} className="d-block">
                              {link.label}
                            </Link>
                          ) : (
                            <p key={linkIdx} className="d-block mb-0">{link.label}</p>
                          )
                        )}
                      </div>
                    </div>
                    <div className="space30 d-lg-none d-block" />
                  </Col>
                ))}
              </Row>

              <div className="space60" />
              <Row>
                <Col lg={6}>
                  <div className="img1 image-anime">
                    <Image src={img2} alt="Contact Images" width={526} height={575} className="img-fluid" />
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="contact-author-boxarea">
                    <h3>Get In Touch Now</h3>
                    <div className="space8" />
                    <CallToActionForm />
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
        <div className="space60" />
        <Container fluid>
          <Row>
            <Col lg="12">
              <div className="map-items">
                <div className="googpemap">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3432.925237737174!2d76.7599255!3d30.6360645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390feb9c738e87f5%3A0x34e1a734f1f783b!2sMartech%20Space%20Castle!5e0!3m2!1sen!2sin!4v1752219460258!5m2!1sen!2sin" width="100%" height="600" loading="lazy"></iframe>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Contact
