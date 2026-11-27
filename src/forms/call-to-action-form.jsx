// 'use client';

// import React, { useRef, useState } from "react";
// import emailjs from "@emailjs/browser";
// // import Link from "next/link";
// import { Col, Container, Row } from 'react-bootstrap';
// import { FaArrowRight } from 'react-icons/fa6';
// import { useRouter } from "next/router";



// const CallToActionForm = () => {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [phone, setPhone] = useState("");
//     const [requested, setRequested] = useState("");
//     const [message, setMessage] = useState("");
//     const [errors, setErrors] = useState({});
//     const router = useRouter();

//     const validateForm = () => {
//         const newErrors = {};

//         if (!name) {
//             newErrors.name = "Name is required";
//         }
//         if (!email) {
//             newErrors.email = "Email is required";
//         }

//         // if (!phone) {
//         //     newErrors.phone = "Phone number is required";
//         // } else {
//         //     // Use a regular expression to validate the phone number
//         //     const phoneRegex = /^\d{10}$/; // Change this regex as needed
//         //     if (!phoneRegex.test(phone)) {
//         //         newErrors.phone = "Invalid phone number";
//         //     }
//         // }

//         if (!phone) {
//             newErrors.phone = "Phone number is required";
//         } else {
//             const phoneRegex = /^(\+91)?\d{10}$/;  
//             if (!phoneRegex.test(phone)) {
//                 newErrors.phone = "Invalid phone number (use 10 digits or +91 followed by 10 digits)";
//             }
//         }

//         if (!requested) {
//             newErrors.requested = "Please select a option";
//         }

//         if (!message) {
//             newErrors.message = "Message is required";
//         }

//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();

//         //Your EmailJS Service ID, template ID, And Public Key
//         const serviceId = "martech_lead";
//         const templateId = "template_5q52ye3";
//         const publicKey = "lSNRoTAwNXTuhRmOQ";

//         //Your EmailJS Service ID, template ID, And Public Key
//         const templateParams = {
//             full_name: name,
//             email_address: email,
//             phone_number: phone,
//             requested_services: requested,
//             // to_name: "SEO Space Castle",
//             message: message,
//         };
//         if (validateForm()) {
//             //Your EmailJS Service ID, template ID, And Public Key
//             emailjs
//                 .send(serviceId, templateId, templateParams, publicKey)
//                 .then((response) => {
//                     console.log("Email Sent Successfully", response);
//                     setName("");
//                     setEmail("");
//                     setPhone("");
//                     setRequested("");
//                     setMessage("");
//                 })
//                 .catch((error) => {
//                     console.error("Error sending email:", error);
//                 });
//             setTimeout(() => {
//                 router.push("/thank-you");
//             }, 1000);
//             // alert("Your submission was successful.");
//         }
//     };

//     return (
//         <>
//             <form onSubmit={handleSubmit}>
//                 <Row>
//                     <Col lg={6}>
//                         <div className="input-area">
//                             <input type="text" maxLength="15" placeholder="Full Name*" value={name}
//                                 onChange={(e) => setName(e.target.value)} />
//                             {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
//                         </div>
//                     </Col>
//                     {/* <Col lg={6}>
//                         <div className="input-area">
//                             <input type="text" placeholder="Last Name*" />
//                         </div>
//                     </Col> */}
//                     <Col lg={6}>
//                         <div className="input-area">
//                             <input type="tel" placeholder="Phone Number*" value={phone}
//                                 onChange={(e) => setPhone(e.target.value)} />
//                             {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
//                         </div>
//                     </Col>
//                     <Col lg={12}>
//                         <div className="input-area">
//                             <input type="email" placeholder="Email Address*" value={email}
//                                 onChange={(e) => setEmail(e.target.value)} />
//                             {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
//                         </div>
//                     </Col>
//                     <Col lg={12}>
//                         <div className="input-area">
//                             {/* <input type="text" placeholder="Service Type*" /> */}
//                             <select
//                                 value={requested}
//                                 onChange={(e) => setRequested(e.target.value)}
//                             >
//                                 <option value="">Requested Services</option>
//                                 <option value="Marketing Strategy Consultation">Marketing Strategy Consultation</option>
//                                 <option value="Marketing Technology Consultation">Marketing Technology Consultation</option>
//                                 <option value="Other Query">Other Query</option>
//                             </select>
//                             {errors.requested && (
//                                 <p style={{ color: "red" }}>{errors.requested}</p>
//                             )}
//                         </div>
//                     </Col>
//                     <Col lg={12}>
//                         <div className="input-area">
//                             <textarea placeholder="Please Type Your Message Here....." value={message}
//                                 onChange={(e) => setMessage(e.target.value)} />
//                             {errors.message && (
//                 <p style={{ color: "red" }}>{errors.message}</p>
//               )}  
//                         </div>
//                     </Col>
//                     <Col lg={12}>
//                         <div className="space32" />
//                         <div className="input-area">
//                             <button type="submit" className="vl-btn2">
//                               Book Your Consultation  <FaArrowRight />
//                             </button>
//                         </div>
//                     </Col>
//                 </Row>
//             </form>
//         </>
//     );
// };

// export default CallToActionForm;
"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
// import Link from "next/link";
import { Col, Container, Row } from "react-bootstrap";
import { FaArrowRight } from "react-icons/fa6";
import { useRouter } from "next/router";
import ReCAPTCHA from "react-google-recaptcha";

// reCAPTCHA v2 site key (public — safe to expose in frontend code)
const RECAPTCHA_SITE_KEY = "6Lctr5ItAAAAADJGp3Nhq8huuZ_7v8GL0-IZOnf-";

const CallToActionForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requested, setRequested] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot field — real users never see/fill this
  const [captchaToken, setCaptchaToken] = useState(null);
  const [errors, setErrors] = useState({});
  const recaptchaRef = useRef(null);
  const router = useRouter();

  const validateForm = () => {
    const newErrors = {};

    if (!name) {
      newErrors.name = "Name is required";
    }
    if (!email) {
      newErrors.email = "Email is required";
    }

    // if (!phone) {
    //     newErrors.phone = "Phone number is required";
    // } else {
    //     // Use a regular expression to validate the phone number
    //     const phoneRegex = /^\d{10}$/; // Change this regex as needed
    //     if (!phoneRegex.test(phone)) {
    //         newErrors.phone = "Invalid phone number";
    //     }
    // }

    if (!phone) {
      newErrors.phone = "Phone number is required";
    } else {
      const phoneRegex = /^(\+91)?\d{10}$/;
      if (!phoneRegex.test(phone)) {
        newErrors.phone =
          "Invalid phone number (use 10 digits or +91 followed by 10 digits)";
      }
    }

    if (!requested) {
      newErrors.requested = "Please select a option";
    }

    if (!message) {
      newErrors.message = "Message is required";
    }

    if (!captchaToken) {
      newErrors.captcha = "Please verify you're not a robot";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Honeypot check — if this hidden field has anything in it, it's a bot.
    // Silently bail out without showing an error (don't tip bots off).
    if (company) {
      console.warn("Honeypot triggered — submission blocked");
      return;
    }

    //Your EmailJS Service ID, template ID, And Public Key
    const serviceId = "martech_lead";
    const templateId = "template_5q52ye3";
    const publicKey = "lSNRoTAwNXTuhRmOQ";

    //Your EmailJS Service ID, template ID, And Public Key
    const templateParams = {
      full_name: name,
      email_address: email,
      phone_number: phone,
      requested_services: requested,
      // to_name: "SEO Space Castle",
      message: message,
    };
    if (validateForm()) {
      //Your EmailJS Service ID, template ID, And Public Key
      emailjs
        .send(serviceId, templateId, templateParams, publicKey)
        .then((response) => {
          console.log("Email Sent Successfully", response);
          setName("");
          setEmail("");
          setPhone("");
          setRequested("");
          setMessage("");
          setCaptchaToken(null);
          recaptchaRef.current?.reset();
        })
        .catch((error) => {
          console.error("Error sending email:", error);
        });
      setTimeout(() => {
        router.push("/thank-you");
      }, 1000);
      // alert("Your submission was successful.");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Row>
          {/* Honeypot field — hidden from real users via CSS, bots tend to fill every field */}
          <div
            style={{
              position: "absolute",
              left: "-9999px",
              width: "1px",
              height: "1px",
              overflow: "hidden",
            }}
            aria-hidden="true"
          >
            <label htmlFor="company">Company</label>
            <input
              type="text"
              id="company"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <Col lg={6}>
            <div className="input-area">
              <input
                type="text"
                maxLength="15"
                placeholder="Full Name*"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
            </div>
          </Col>
          {/* <Col lg={6}>
                        <div className="input-area">
                            <input type="text" placeholder="Last Name*" />
                        </div>
                    </Col> */}
          <Col lg={6}>
            <div className="input-area">
              <input
                type="tel"
                placeholder="Phone Number*"
                value={phone}
                maxLength={10}
                onChange={(e) => {
                  const digitsOnly = e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 10);
                  setPhone(digitsOnly);
                }}
              />
              {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
            </div>
          </Col>
          <Col lg={12}>
            <div className="input-area">
              <input
                type="email"
                placeholder="Email Address*"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
            </div>
          </Col>
          <Col lg={12}>
            <div className="input-area">
              {/* <input type="text" placeholder="Service Type*" /> */}
              <select
                value={requested}
                onChange={(e) => setRequested(e.target.value)}
              >
                <option value="">Requested Services</option>
                <option value="Marketing Strategy Consultation">
                  Marketing Strategy Consultation
                </option>
                <option value="Marketing Technology Consultation">
                  Marketing Technology Consultation
                </option>
                <option value="Other Query">Other Query</option>
              </select>
              {errors.requested && (
                <p style={{ color: "red" }}>{errors.requested}</p>
              )}
            </div>
          </Col>
          <Col lg={12}>
            <div className="input-area">
              <textarea
                placeholder="Please Type Your Message Here....."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              {errors.message && (
                <p style={{ color: "red" }}>{errors.message}</p>
              )}
            </div>
          </Col>

          <Col lg={12}>
            <div className="space32" />
            <div className="input-area">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={RECAPTCHA_SITE_KEY}
                onChange={(token) => setCaptchaToken(token)}
                onExpired={() => setCaptchaToken(null)}
              />
              {errors.captcha && (
                <p style={{ color: "red" }}>{errors.captcha}</p>
              )}
            </div>
          </Col>

          <Col lg={12}>
            <div className="space32" />
            <div className="input-area">
              <button type="submit" className="vl-btn2">
                Book Your Consultation <FaArrowRight />
              </button>
            </div>
          </Col>
        </Row>
      </form>
    </>
  );
};

export default CallToActionForm;
