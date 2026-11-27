import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  FaUser,
  FaEnvelopeOpen,
  FaPhone,
  FaBook,
  FaPen,
} from "react-icons/fa6";

const ApplyForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requested, setRequested] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const router = useRouter();

  const validateForm = () => {
    const newErrors = {};

    if (!name) {
      newErrors.name = "Name is required";
    }
    if (!email) {
      newErrors.email = "Email is required";
    }

    if (!phone) {
      newErrors.phone = "Phone number is required";
    } else {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(phone)) {
        newErrors.phone = "Invalid phone number";
      }
    }

    if (!requested) {
      newErrors.requested = "Please select a option";
    }

    if (!message) {
      newErrors.message = "Introduction is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // EmailJS Service ID, Template ID, And Public Key
    const serviceId = "service_p1dkkyl";
    const templateId = "template_rod6hsy";
    const publicKey = "I6wD4lJRtiKtyOA97";

    const templateParams = {
      full_name: name,
      email_address: email,
      phone_number: `+91 ${phone}`,
      requested_services: requested,
      message: message,
    };

    if (validateForm()) {
      emailjs
        .send(serviceId, templateId, templateParams, publicKey)
        .then((response) => {
          console.log("Email Sent Successfully", response);
          setName("");
          setEmail("");
          setPhone("");
          setRequested("");
          setMessage("");
        })
        .catch((error) => {
          console.error("Error sending email:", error);
        });
      setTimeout(() => {
        router.push("/thank-you");
      }, 1000);
    }
  };

  return (
    <section className="apply-form-area" id="apply-form">
      <div className="container">
        <div className="apply-form-heading text-center">
          <h2>Join Our Team</h2>
          <p>Fill out the form below and we&apos;ll get back to you.</p>
        </div>
        <form className="apply-form" onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-lg-6">
              <div className="input-item">
                <span>
                  <FaUser />
                </span>
                <input
                  type="text"
                  maxLength="15"
                  placeholder="First Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <p className="error-text">{errors.name}</p>}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="input-item">
                <span>
                  <FaEnvelopeOpen />
                </span>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <p className="error-text">{errors.email}</p>}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="input-item input-item--phone">
                <span>
                  <FaPhone />
                </span>
                <span className="phone-prefix">+91</span>
                <input
                  type="tel"
                  maxLength="10"
                  placeholder="Phone Number"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, ""))
                  }
                />
                {errors.phone && <p className="error-text">{errors.phone}</p>}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="input-item">
                <span>
                  <FaBook />
                </span>
                <select
                  value={requested}
                  onChange={(e) => setRequested(e.target.value)}
                >
                  <option value="">Open Hiring! Position</option>
                  <option value="Digital Marketing Manager / TL">
                    Digital Marketing Manager / TL
                  </option>
                  <option value="Social Media Executive / ORM">
                    Social Media Executive / ORM
                  </option>
                  <option value="SEO Executive">SEO Executive</option>
                  <option value="PPC Executive">PPC Executive</option>
                  <option value="Content Writer">Content Writer</option>
                  <option value="Graphic & UI/UX Designer">
                    Graphic & UI/UX Designer
                  </option>
                  <option value="BDM / BDE">BDM / BDE</option>
                  <option value="Sales Manager">Sales Manager</option>
                  <option value="Tele Sales">Tele Sales</option>
                  <option value="Email Marketer">Email Marketer</option>
                  <option value="Front-End Developer">
                    Front-End Developer
                  </option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full-Stack Developer">
                    Full-Stack Developer
                  </option>
                  <option value="Web Developer">Web Developer</option>
                  <option value="WordPress Developer">
                    WordPress Developer
                  </option>
                  <option value="ReactJS Developer">ReactJS Developer</option>
                  <option value="Laravel Developer">Laravel Developer</option>
                  <option value="PHP Developer">PHP Developer</option>
                  <option value="Other">Other</option>
                </select>
                {errors.requested && (
                  <p className="error-text">{errors.requested}</p>
                )}
              </div>
            </div>

            <div className="col-12">
              <div className="input-item-textarea">
                <div className="postbox__text-single">
                  <p className="mb-0">
                    Interested candidates can share their CV at&nbsp;
                    <Link
                      href="mailto:hr@martechspacecastle.com"
                      className="text_stylelink"
                    >
                      hr@martechspacecastle.com&nbsp;
                    </Link>
                    or Contact us at&nbsp;
                    <Link href="tel:+916239845962" className="text_stylelink">
                      +91 6239845962&nbsp;
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="input-item-textarea">
                <span>
                  <FaPen />
                </span>
                <textarea
                  placeholder="Brief Introduction About Your Specific Skills And Job Role....."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                {errors.message && (
                  <p className="error-text">{errors.message}</p>
                )}
              </div>
              <button type="submit" className="it-cta-form-submit border-0">
                Submit Request
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ApplyForm;