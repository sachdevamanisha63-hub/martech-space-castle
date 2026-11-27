import logo from '../../../../public/assets/img/logo/Martech-White-Logo.png';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Collapse } from 'react-bootstrap';
import {
  FaChevronDown, FaChevronRight, FaFacebookF, FaInstagram, FaLinkedinIn, FaLocationDot, FaPhone, FaRegEnvelope, FaXmark, FaXTwitter, FaYoutube,
  FaPinterest,
} from 'react-icons/fa6';
const menuItems = [
  { path: '/', label: 'Home' },
  {
    title: 'What We Offer',
    links: [
      { path: '/service/', label: 'Our Services' },
      { path: '/marketing-strategy-consultation/', label: 'Marketing Strategy Consultation' },
      { path: '/marketing-technology-consultation/', label: 'Marketing Technology Consultation' },
      { path: 'https://seospacecastle.in/', label: 'Our Digital Marketing Services' },
    ],
  },
  // { path: '/service/', label: 'Service' },
  //   {
  //   title: 'What We Offer',
  //   links: [
  //     { path: '/marketing-strategy-consultation/', label: 'Marketing Strategy Consultation' },
  //     { path: '/marketing-technology-consultation/', label: 'Marketing Technology Consultation' },
  //   ],
  // },
  // { path: '/case', label: 'Case Study' },
    { path: '/channel-partner/', label: 'Channel-Partner' },
  { path: '/about/', label: 'About Us' },
  { path: '/faq/', label: 'FAQ' },
  { path: '/blogs/', label: 'Blogs' },
  { path: '/contact/', label: 'Contact' },
  {
  title: 'Career',
  path: '/careers/',
  links: [
    { path: '/hiring/', label: 'Hiring' },
    { path: '/internship/', label: 'Internship' },
    { path: '/digital-marketing/', label: 'Digital Marketing' },
    { path: '/sales-marketing/', label: 'Sales & Marketing' },
  ],
},
]
const MenuItem = ({
  item
}) => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen(!open);
  const hasSubItems = item.links || item.children;

  return <li className="nav-item has-dropdown">
    <div className="d-flex justify-content-between align-items-center text-white cursor-pointer" onClick={hasSubItems ? toggle : undefined}>
        {/* <Link href="">{item.title || item.label}</Link> */}
         <Link href={item.path || '#'} className="nav-link">{item.title || item.label}</Link>
        <div className="vl-mega-menu"></div>
        {hasSubItems && <button className="vl-menu-close">{open ? <FaChevronDown /> : <FaChevronRight />}</button>}
      </div>
    <Collapse in={open}>
      <ul className="list-unstyled ms-4">
        {item.links?.map((link, idx) => <li key={idx} className="nav-item">
          {link.img ? <div className="vl-home-thumb">
            <div className="img1 mb-2">
              <Image src={link.img} alt={link.label} className="img-fluid" priority={true} blurDataURL={link.img} />
            </div>
            <Link href={link.path} className="d-block mb-2 ">
              {link.label}
            </Link>
            <div className="btn-area1 d-flex flex-column gap-1 align-items-center">
              <Link href={`/multi${link.path}`} className="vl-btn1 p-0">
                <span className="vl-btn1">Multi Page</span>
              </Link>
              <div className="space16" />
              <Link href={`/single${link.path}`} className="vl-btn1 p-0">
                <span className="vl-btn1">One Page</span>
              </Link>
            </div>
          </div> : <Link href={link.path} className="nav-link">
            {link.label}
          </Link>}
        </li>)}
        {item.children?.map((child, idx) => <MenuItem key={idx} item={child} />)}
      </ul>
    </Collapse>
  </li>;
};
const MobileMenu = ({
  openMobilMenu,
  toggleMobilMenu
}) => {
  return <>
    <div className={`vl-offcanvas ${openMobilMenu ? 'vl-offcanvas-open' : ''}`}>
      <div className="vl-offcanvas-wrapper">
        <div className="vl-offcanvas-header d-flex justify-content-between align-items-center mb-90">
          <div className="vl-offcanvas-logo">
            <Link href="/multi/home-1" className="header1-logo-white">
              <Image src={logo} alt="logo" className="img-fluid" priority={true} blurDataURL={logo} />
            </Link>
          </div>
          <div className="vl-offcanvas-close">
            <button onClick={toggleMobilMenu} className="vl-offcanvas-close-toggle">
              <FaXmark />
            </button>
          </div>
        </div>

        <div className="vl-offcanvas-menu d-lg-none mb-40">
          <nav>
            <ul className="gap-1 p-0 fw-medium">
              {menuItems.map((item, index) => <MenuItem key={index} item={item} />)}
            </ul>
          </nav>
        </div>
        <div className="space20" />
        <div className="vl-offcanvas-info">
          <h3 className="vl-offcanvas-sm-title">Contact Us</h3>
          <div className="space20" />
          <span>
            <Link href="tel:+916239845962">
              <FaRegEnvelope className="fa-regular" /> +91 6239845962
            </Link>
          </span>
          <span>
            <Link href="mailto:support@martechspacecastle.com">
              <FaPhone className="fa-solid" /> support@martechspacecastle.com
            </Link>
          </span>
          <span>
            <Link href="https://maps.app.goo.gl/FQvphdpSXkEMVmpN8"
              target="_blank">
              <FaLocationDot className="fa-solid" /> 242-4th floor, Mohali Citi Center 2, Sahibzada Ajit Singh Nagar, Punjab 140306
            </Link>
          </span>
        </div>

        <div className="space20" />
        <div className="vl-offcanvas-social">
          <h4 className="vl-offcanvas-sm-title">Follow Us</h4>
          <div className="space20" />
          <Link href="https://facebook.com" target="_blank">
            <FaFacebookF />
          </Link>
          &nbsp;
          <Link href="https://instagram.com" target="_blank">
            <FaInstagram />
          </Link>
          &nbsp;
          <Link href="https://linkedin.com" target="_blank">
            <FaLinkedinIn />
          </Link>
          &nbsp;
          <Link href="https://twitter.com" target="_blank">
            <FaXTwitter />
          </Link>
          &nbsp;
          <Link href="https://youtube.com" target="_blank">
            <FaYoutube />
          </Link>
          &nbsp;
          <Link href="https://pinterest.com" target="_blank">
            <FaPinterest />
          </Link>
        </div>
      </div>
    </div>
    <div className={`vl-offcanvas-overlay ${openMobilMenu ? 'vl-offcanvas-overlay-open' : ''}`} />
  </>;
};
export default MobileMenu;