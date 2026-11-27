import thankyou from 'public/assets/img/elements/thank-you.png';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
// import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight, } from 'react-icons/fa6';

const TyArea = () => {
  // useEffect(() => {
  //   trackEvent("Page_View", { page: "/thank-you" });
  // }, []);

  return (
    <>
      <div className="container-fluid ty-bg">
        <div className="container h-100">
          <div className="row h-100">
            <div className="col-12 mx-50 text-center">
              <div className="ty-wrap h-100">
                <Image
                  className="mb-20"
                  src={thankyou}
                  alt="Thank You Image"
                  style={{ height: "100px", width:"100px" }}
                />
                <h1>Thank You</h1>
                <p>
                  Thank you for reaching out! We've received your inquiry and
                  our team will contact you shortly.
                </p>

                {/* <div className="da-header-cta-btn float-end mt-35">
                  <Link to="/" className="tp-grd-btn">
                    Go To Home Page
                    <span className="ml-10">
                      <i className="fal fa-long-arrow-right"></i>
                      <i className="fal fa-long-arrow-right"></i>
                    </span>
                  </Link>
                </div> */}
                <div className="space32" />
                <div className="btn-area1" data-aos="fade-left" data-aos-duration={1100}>
                  <Link className="vl-btn6" href="/">
                    Go To Home Page
                    <span className="arrow1">
                      <FaArrowRight className="fa-solid" />
                    </span>
                    <span className="arrow2">
                      <FaArrowRight className="fa-solid" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default TyArea;
