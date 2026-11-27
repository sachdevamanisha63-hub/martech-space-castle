import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa6';
import { GiGhost } from 'react-icons/gi';
import logo from "public/assets/img/icons/sub-logo1.svg";

const RecentClients = () => {
  const clientLogos = [
    { id: 1, src: "/assets/img/brand/Accounts-2-Arun-Logo-BG.jpg", alt: 'Accounts 2 Arun' },
    { id: 2, src: "/assets/img/brand/Francolease-Logo.png", alt: 'Francolease' },
    { id: 3, src: "/assets/img/brand/Baesthetico-final-black-logo.png", alt: 'Baesthetico' },
    { id: 4, src: "/assets/img/brand/Milestone-Logo-Tran.png", alt: 'Milestone' },
    { id: 5, src: "/assets/img/brand/AF-Logo.png", alt: 'AF Logo' },
    { id: 6, src: "/assets/img/brand/Triple-Shot-Logo.jpg", alt: 'Triple Shot' },
    { id: 7, src: "/assets/img/brand/Tooth-Spot-Logo.png", alt: 'Tooth Spot' },
    { id: 8, src: "/assets/img/brand/Ravneettk-Logo.jpeg", alt: 'Ravneettk' },
    { id: 9, src: "/assets/img/brand/Orbit-Biotech-Logo.webp", alt: 'Orbit Biotech' },
    { id: 10, src: "/assets/img/brand/Advocate-Singh-Logo.webp", alt: 'Advocate Singh' },
    { id: 11, src: "/assets/img/brand/AtoZ-Brokers-Logo.webp", alt: 'AtoZ Brokers' },
    { id: 12, src: "/assets/img/brand/Travel-Frame-Logo-1.webp", alt: 'Travel Frame' },
    { id: 13, src: "/assets/img/brand/Theronation-Health-Care-Logo.webp", alt: 'Theronation Health Care' },
    { id: 14, src: "/assets/img/brand/my-gm-academy-logo.webp", alt: 'My GM Academy' },
    { id: 15, src: "/assets/img/brand/SimcoCart-Final-logo.webp", alt: 'SimcoCart' },
    { id: 16, src: "/assets/img/brand/E-vahan-logo.webp", alt: 'E-Vahan' },
    { id: 17, src: "/assets/img/brand/Raavi-Consultants-Logo.webp", alt: 'Raavi Consultants' },
    { id: 18, src: "/assets/img/brand/Maxicom-Logo.webp", alt: 'Maxicom' },
    { id: 19, src: "/assets/img/brand/Mediators-India-Logo.webp", alt: 'Mediators India' },
    { id: 20, src: "/assets/img/brand/Chefs-Home-Around-Logo.webp", alt: 'Chefs Home Around' },
    { id: 21, src: "/assets/img/brand/Caius-Seren-Logo.webp", alt: 'Caius Seren' },
    { id: 22, src: "/assets/img/brand/Techlife-Solutions-Logo.webp", alt: 'Techlife Solutions' },
  ];

  const topHeaderLogos = clientLogos.slice(0, 3);
  const mainGridLogos = clientLogos.slice(3);

  return (
    <section className="recent-clients-section">
      <div className="container p-0">
        <div className="clients-layout-grid">
             <div className="about6-header heading7 client-header-block">
                {/* <h5 data-aos="fade-left" data-aos-duration={800}>
                  <span>
                    <Image src={logo} alt="Logo" />
                  </span>
                  Some of our clients
                </h5> */}
                <div className="space18" />
                <h2 className="text-anime-style-3">Recent Clients</h2>
              </div>

          {/* <div className="client-header-block">
            <div className="subtitle">
              <span className="line"></span> Some of our
            </div>
            <h2 className="title">Recent Clients</h2>
          </div> */}

          <div className="top-logos-wrapper">
            {topHeaderLogos.map((logo) => (
              <div key={logo.id} className="logo-box">
                {logo.src ? (
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    style={{ objectFit: 'contain', padding: '24px' }}
                  />
                ) : (
                  <span className="logo-fallback-text">{logo.alt}</span>
                )}
              </div>
            ))}
          </div>

          <div className="main-logos-wrapper">
            {mainGridLogos.map((logo) => (
              <div key={logo.id} className="logo-box">
                {logo.src ? (
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    style={{ objectFit: 'contain', padding: '24px' }}
                  />
                ) : (
                  <span className="logo-fallback-text">{logo.alt}</span>
                )}
              </div>
            ))}

            <Link href="/contact/" className="logo-box view-more-box">
              <span>You want to be next?</span>
              <GiGhost style={{ fontSize: '60px !important', marginLeft: '8px' }} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RecentClients;