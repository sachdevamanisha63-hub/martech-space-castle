import Link from "next/link";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const job_post_data = [
  { id: 1, job_info: "Full-time", location: "Mohali", title: "Digital Marketing Manager / TL", link: "/apply-now" },
  { id: 2, job_info: "Full-time", location: "Mohali", title: "Social Media Executive / ORM", link: "/apply-now" },
  { id: 3, job_info: "Full-time", location: "Mohali", title: "SEO Executive", link: "/apply-now" },
  { id: 4, job_info: "Full-time", location: "Mohali", title: "PPC Executive", link: "/apply-now" },
  { id: 5, job_info: "Full-time", location: "Mohali", title: "Content Writer", link: "/apply-now" },
  { id: 6, job_info: "Full-time", location: "Mohali", title: "Graphic & UI/UX Designer", link: "/apply-now" },
  { id: 7, job_info: "Full-time", location: "Mohali", title: "BDE/BDM", link: "/apply-now" },
  { id: 8, job_info: "Full-time", location: "Mohali", title: "Email Marketer", link: "/apply-now" },
  { id: 9, job_info: "Full-time", location: "Mohali", title: "Front-End Developer", link: "/apply-now" },
  { id: 10, job_info: "Full-time", location: "Mohali", title: "Backend Developer", link: "/apply-now" },
  { id: 11, job_info: "Full-time", location: "Mohali", title: "Full-Stack Developer", link: "/apply-now" },
  { id: 12, job_info: "Full-time", location: "Mohali", title: "Web Developer", link: "/apply-now" },
  { id: 13, job_info: "Full-time", location: "Mohali", title: "WordPress Developer", link: "/apply-now" },
  { id: 14, job_info: "Full-time", location: "Mohali", title: "ReactJS Developer", link: "/apply-now" },
  { id: 15, job_info: "Full-time", location: "Mohali", title: "Laravel Developer", link: "/apply-now" },
  { id: 16, job_info: "Full-time", location: "Mohali", title: "PHP Developer", link: "/apply-now" },
];

const JobPostArea = () => {
  return (
    <div className="tp-job-post-area">
      <div className="container">
        <div className="row">
          {job_post_data.map((item) => (
            <div key={item.id} className="col-lg-6 wow tpfadeUp">
              <div className="tp-job-item">
                <div className="tp-job-item__info">
                  <span>
                    {item.job_info}, {item.location}
                  </span>
                  <h3 className="tp-job-item__title">
                    <Link href="#">{item.title}</Link>
                  </h3>
                </div>
                <Link href={item.link} className="tp-job-item__btn">
                  Apply Now
                  <span className="tp-job-item__btn-icon">
                    <FaArrowRightLong />
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JobPostArea;