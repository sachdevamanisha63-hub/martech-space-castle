import React, { useState, useEffect } from "react";
import useSticky from "./use-sticky";
import { FaArrowUp } from 'react-icons/fa6';

const ScrollToTop = () => {
  const { sticky } = useSticky();

  const [showScroll, setShowScroll] = useState(false);

  const checkScrollTop = () => {
    if (!showScroll && window.pageYOffset > 400) {
      setShowScroll(true);
    } else if (showScroll && window.pageYOffset <= 400) {
      setShowScroll(false);
    }
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, []);

  return (
    <>
      {/* <!-- Scroll-top --> */}
      <button
        onClick={scrollTop}
        className={`tp-back-to-top  ${sticky ? "show" : ""}`}
        data-target="html"
      >
        <FaArrowUp size={18} />
        {/* <i className="fal fa-angle-double-up"></i> */}
        {/* <div className="position-relative">
              <div className="position-absolute top-50 start-50 z-20 translate-middle text-white">
                <FaArrowUp size={18} />
              </div>
            </div> */}
      </button>
      
      {/* <!-- Scroll-top-end--> */}
    </>
  );
};

export default ScrollToTop;
