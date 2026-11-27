import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
const EMAILJS_SERVICE_ID = "service_p1dkkyl";
const EMAILJS_TEMPLATE_ID = "template_k8io8wm";
const EMAILJS_PUBLIC_KEY = "I6wD4lJRtiKtyOA97";
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbw8kiUU84ptI4MCU4CYZ9hhU8leBjyg4kJOjuAd4qFKjFbkAUWxN_7rfIMAynAyeG51/exec";
const RECAPTCHA_SITE_KEY = "6LfLpzUtAAAAANj_cjYss4BhrCxMVAWeQBIFYl_d";

// Change this to wherever your thank-you page actually lives
const THANK_YOU_URL = "/thank-you";

const InternshipForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    emailAddress: '',
    currentCity: '',
    qualification: '',
    collegeName: '',
    internshipRole: '',
    consent: false
  });

  // Honeypot field 
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [recaptchaReady, setRecaptchaReady] = useState(false);
  const formStartTime = useRef(Date.now());

  // reCAPTCHA v3 script load 
  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
    script.async = true;
    script.onload = () => setRecaptchaReady(true);
    document.head.appendChild(script);

    return () => {
      const existing = document.querySelector(`script[src*="recaptcha"]`);
      if (existing) existing.remove();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (honeypot) {
      console.warn("Bot detected via honeypot");
      // Still redirect so bots (and anyone watching) see a normal success flow
      window.location.href = THANK_YOU_URL;
      return;
    }

    const timeSpent = (Date.now() - formStartTime.current) / 1000;
    if (timeSpent < 3) {
      console.warn("Bot detected via time check");
      window.location.href = THANK_YOU_URL;
      return;
    }

    if (!formData.internshipRole) {
      alert("Please select an internship track.");
      return;
    }

    if (!formData.consent) {
      alert("Please accept the accuracy consent box.");
      return;
    }

    setLoading(true);

    try {
      // 3. reCAPTCHA v3 token
      let recaptchaToken = '';
      if (recaptchaReady && window.grecaptcha) {
        recaptchaToken = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: 'submit' });
      }

      // 4. EmailJS — 
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          fullName: formData.fullName,
          mobileNumber: formData.mobileNumber,
          emailAddress: formData.emailAddress,
          currentCity: formData.currentCity,
          qualification: formData.qualification,
          collegeName: formData.collegeName,
          internshipRole: formData.internshipRole,
        },
        EMAILJS_PUBLIC_KEY
      );

      // 5. Google Sheet — 
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify({
          ...formData,
          recaptchaToken,
        }),
      });

      // Reset form state (in case the redirect is slow or blocked)
      setFormData({
        fullName: "",
        mobileNumber: "",
        emailAddress: "",
        currentCity: "",
        qualification: "",
        collegeName: "",
        internshipRole: "",
        consent: false,
      });

      formStartTime.current = Date.now();

      // Redirect to the thank-you page instead of showing an alert
      window.location.href = THANK_YOU_URL;

    } catch (error) {
      console.error("Submit Error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="modern-internship-section">
      <div className="gradient-glow-1"></div>
      <div className="gradient-glow-2"></div>

      <div className="internship-wrapper">
        <div className="section-header">
          <span className="badge">Martech Space Castle</span>
          <h2>Ready to Kickstart Your Career?</h2>
          <p>Fill in your details to apply for our Marketing, Technology, and Sales Internship Program.</p>
        </div>

        <form onSubmit={handleSubmit} className="modern-form">

          {/* HONEYPOT FIELD */}
          <div style={{ display: 'none' }} aria-hidden="true">
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex="-1"
              autoComplete="off"
            />
          </div>

          <div className="form-inputs-grid">
            <div className="input-field-group">
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder=" "
                value={formData.fullName}
                onChange={handleChange}
                required
              />
              <label htmlFor="fullName">Full Name</label>
            </div>

            <div className="input-field-group">
              <input
                type="tel"
                id="mobileNumber"
                name="mobileNumber"
                placeholder=" "
                value={formData.mobileNumber}
                onChange={handleChange}
                required
              />
              <label htmlFor="mobileNumber">Mobile Number</label>
            </div>

            <div className="input-field-group">
              <input
                type="email"
                id="emailAddress"
                name="emailAddress"
                placeholder=" "
                value={formData.emailAddress}
                onChange={handleChange}
                required
              />
              <label htmlFor="emailAddress">Email Address</label>
            </div>

            <div className="input-field-group">
              <input
                type="text"
                id="currentCity"
                name="currentCity"
                placeholder=" "
                value={formData.currentCity}
                onChange={handleChange}
                required
              />
              <label htmlFor="currentCity">Current City</label>
            </div>

            <div className="input-field-group">
              <input
                type="text"
                id="qualification"
                name="qualification"
                placeholder=" "
                value={formData.qualification}
                onChange={handleChange}
                required
              />
              <label htmlFor="qualification">Highest Qualification</label>
            </div>

            <div className="input-field-group">
              <input
                type="text"
                id="collegeName"
                name="collegeName"
                placeholder=" "
                value={formData.collegeName}
                onChange={handleChange}
                required
              />
              <label htmlFor="collegeName">College/University Name</label>
            </div>

            <div className="role-selection-wrapper" style={{
              gridColumn: "1 / -1",
              width: "100%",
              marginTop: "20px"
            }}>
              <label
                htmlFor="internshipRole"
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "14px",
                  fontWeight: "500",
                  color: "#555"
                }}
              >
                Internship Applying For <span style={{ color: "red" }}>*</span>
              </label>

              <select
                id="internshipRole"
                name="internshipRole"
                value={formData.internshipRole}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "14px 18px",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  background: "#fff",
                  fontSize: "15px",
                  color: "#333",
                  outline: "none",
                  cursor: "pointer",
                  boxSizing: "border-box"
                }}
              >
                <option value="">Select Internship Role</option>
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Sales Marketing">Sales Marketing</option>
              </select>
            </div>
          </div>

          <div className="custom-consent-box">
            <label className="checkbox-container">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                required
              />
              <span className="checkmark"></span>
              <span className="consent-text">I confirm that the information provided is accurate.</span>
            </label>
          </div>

          {/* reCAPTCHA badge note */}
          <p style={{ fontSize: "11px", color: "#999", marginTop: "8px", marginBottom: "0" }}>
            This site is protected by reCAPTCHA and the Google{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" style={{ color: "#999" }}>Privacy Policy</a>{" "}
            and{" "}
            <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" style={{ color: "#999" }}>Terms of Service</a>{" "}
            apply.
          </p>

          <div className="submit-action-area">
            <button type="submit" className="neon-submit-btn" disabled={loading}>
              <span>{loading ? "Submitting..." : "Submit Application"}</span>
              {!loading && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default InternshipForm;