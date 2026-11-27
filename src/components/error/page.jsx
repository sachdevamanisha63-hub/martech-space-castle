import error from 'public/assets/img/all-images/others/error.png';
import Image from 'next/image';
import Link from 'next/link';
import { Col, Container, Row } from 'react-bootstrap';
import { FaAngleRight, FaArrowRight } from 'react-icons/fa6';
const page = () => {
  return <>

    <div className="error-section-area sp5">
      <Container>
        <Row>
          <Col lg={8} className="m-auto">
            <div className="images-conten-area">
              <div className="img1 image-anime">
                <Image src={error} alt="Error Image" />
              </div>
              <div className="space40" />
              <div className="heading2 text-center">
                <h2>Oops!! Page Not Found</h2>
                <div className="space24" />
                <p>
                  While you're here, why not check out some of our top-notch web hosting <br className="d-lg-block d-none" /> services? Whether
                  you're just starting a new website or looking to upgrade <br className="d-lg-block d-none" /> your current hosting, we offer
                  solutions tailored to your needs.
                </p>
                <div className="space32" />
                <div className="btn-area1">
                  <Link href="/" className="vl-btn2">
                    Back To Home Page <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  </>;
};
export default page;