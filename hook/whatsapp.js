import React from 'react';
import useSticky from "./use-sticky";
import { FaWhatsapp } from "react-icons/fa6";




const WhatsAppIcon = () => {

    const { sticky } = useSticky();

  return (
    <a className={`whatsapp-icon  ${sticky ? "show" : ""}`}
      data-target="html"
      href="https://wa.me/+919896952985?text=Tell%20Me%20More%20About%20Your%20Business%20And%20Branding"
      target="_blank"
      rel="noopener noreferrer"
    //   style={{ fontSize: '50px', color: '#25D366' }}
    >
      <FaWhatsapp />
    </a>
  );
};

export default WhatsAppIcon;