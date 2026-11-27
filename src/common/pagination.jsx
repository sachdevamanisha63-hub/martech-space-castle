import React from "react";
import { useRouter } from "next/router";
import _ from "lodash";

const Pagination = ({ items, currentPage, pageSize, onPageChange }) => {
    const router = useRouter();
    const totalPages = Math.ceil(items / pageSize);

    if (totalPages === 1) return null;
    const pages = _.range(1, totalPages + 1);

    const handlePageChange = (page) => {
        if (page > 0 && page <= totalPages) {
            onPageChange(page);
        }
    };

    return (
        <div className="pagination justify-content-center">
            <button className="page-link"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
            >
                Previous
            </button>
            <nav>
                <ul className="pagination justify-content-center">
                    {pages.map((page) => (
                        <li
                            key={page}
                            className={
                                page === currentPage ? "page-item active" : "page-item"
                            }
                        >
                            <a
                                style={{ cursor: "pointer" }}
                                onClick={() => handlePageChange(page)}
                                className="page-link"
                            >
                                {page}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            <button className="page-link"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
