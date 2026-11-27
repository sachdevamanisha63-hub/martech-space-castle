import calender3 from 'public/assets/img/icons/calender3.svg';
import user1 from 'public/assets/img/icons/user1.svg';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from "react";
import { Col, Container, Row } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa6';
// import Pagination from '@/pages/components/Pagination';
import Sidebar from './Sidebar';
import Pagination from "@/src/common/pagination";
import { useRouter } from "next/router";
// import { paginate } from "@/utils/paginate";
import blog from "./blog-data";


const Blog = () => {
  const router = useRouter();
  const { page = "1" } = router.query;

  const currentPage = parseInt(page, 20);
  const pageSize = 20;

  const totalItems = blog.length;
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const entries = blog.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    router.push({
      pathname: router.pathname,
      query: { page },
    });
  };

  return (
    <>
      <div className="vl-blog-v1-area sp5">
        <Container>
          <Row>
            <Col lg={8}>
              <Row>
                {entries.map((item, idx) => (
                  <Col lg={6} md={6} key={idx}>
                    <div className="vl-blog-1-item">
                      <div className="vl-blog-1-thumb image-anime">
                        <Image src={item.image} alt="Post Images" />
                      </div>
                      <div className="vl-blog-1-content">
                        <div className="vl-blog-meta">
                          <ul className="p-0 m-0">
                            <li>
                              <Link href="">
                                <Image src={calender3} alt="Calender" /> {item.date} 
                              </Link><span> |&nbsp;</span>
                            </li>
                            <li>
                              <Link href={`/authors/${item.authorSlug}`}>
                                  <Image src={user1} alt="Author Icon" /> {item.auth} 
                              </Link>
                            </li>
                          </ul>
                        </div>
                        <div className="space16" />
                        <h4 className="vl-blog-1-title">
                          <Link href={`/blogs/${item.slug}`}>{item.title}</Link>
                        </h4>
                        <div className="space20" />
                        <Link href={`/blogs/${item.slug}`} className="readmore">
                          Learn More <FaArrowRight />
                        </Link>
                      </div>
                    </div>
                  </Col>
                ))}
                <Pagination
                items={totalItems}
                currentPage={currentPage}
                pageSize={pageSize}
                onPageChange={handlePageChange}
              />
              </Row>
            </Col>
            <Sidebar />
          </Row>
        </Container>
      </div>
    </>
  )
}

export default Blog
