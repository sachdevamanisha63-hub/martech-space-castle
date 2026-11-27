"use client";

import React, { useState, useEffect } from "react";
import Script from "next/script";

const Consultation = () => {
  
  return (
    <>
      <link
        href="https://assets.calendly.com/assets/external/widget.css"
        rel="stylesheet"
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
      />

      <div className="container-fluid ty-bg calendly-inline-widget-container">
        <div className="container h-100">
          <div className="row h-100">
            <div className="col-12 text-center">
              <div
                className="calendly-inline-widget"
                data-url="https://calendly.com/martechspacecastle-support/30min"
                style={{
                  minWidth: "100%",
                  maxWidth: "100%",
                  height: "100%",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Consultation;
