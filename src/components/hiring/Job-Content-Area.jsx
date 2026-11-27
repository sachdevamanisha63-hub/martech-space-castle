import Link from "next/link";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const job_content = {
  title: "Martech Space Castle is Hiring!",
  description: (
    <>
      Embark on an exciting journey with Martech Space Castle. We are on a
      mission to make a difference and want you to be a part of it. Together,
      let&apos;s shape a brighter future and achieve remarkable success.
    </>
  ),
  btn_text: "Apply Now",
};

const { title, description, btn_text } = job_content;

const JobContentArea = () => {
  return (
    <section className="hiring-ref">
      <h2 className="hiring-ref__title">{title}</h2>
      <p className="hiring-ref__desc">{description}</p>
      <Link href="/apply-now" className="vl-btn6">
        {btn_text}
        <span className="hiring-ref__btn-arrow">
          <FaArrowRightLong />
        </span>
      </Link>

      <style>{`
        .hiring-ref {
          padding: 40px 24px;
          text-align: center;
          margin: 0 auto;
          padding-bottom:10px !important;
        }
        .hiring-ref__title {
          color: var(--header);
          font-weight: 800;
          font-size: 46px;
          margin-top: 20px;
          margin-bottom: 20px !important;
        }
        .hiring-ref__desc {
          color: var(--text);
          line-height: 1.8;
          font-size: 20px;
          margin: 0 0 32px;
          margin-bottom: 20px !important;
        }
        .hiring-ref__btn-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          line-height: 1;
        }
        @media (max-width: 576px) {
          .hiring-ref {
            padding: 56px 20px;
          }
          .hiring-ref__title {
            font-size: 26px;
          }
        }
      `}</style>
    </section>
  );
};

export default JobContentArea;