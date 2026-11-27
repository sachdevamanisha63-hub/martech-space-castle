"use client";

import React, { useEffect, useState } from "react";
import Head from "next/head";  // ✅ Import Head for canonical link
import Aos from "aos";
import "aos/dist/aos.css";
import Loader from "./Loader"; // your loading component
import ScrollToTop from "../../hook/scroll-to-top";
import { useRouter } from "next/router";
// import WhatsAppIcon from "../../hook/whatsapp";

const Wrapper = ({ children }) => {
  const router = useRouter();

  // ✅ Dynamically build the canonical URL
  // const canonicalUrl = (
  //   `https://martechspacecastle.com` +  
  //   (router.asPath === "/" ? "" : router.asPath) +
  //   "/"
  // ).split("?")[0]; 
const canonicalUrl = `https://martechspacecastle.com${router.asPath}`
  .split("?")[0]
  .replace(/\/{2,}/g, "/")
  .replace("https:/", "https://")
  .replace(/\/+$/, "/");

  // const canonicalUrl = (
  //   `https://martechspacecastle.com` +
  //   (router.asPath === "" ? "" : router.asPath)
  // )
  // .replace(/\/+$/, "")   // ❗ remove all trailing slashes
  // .split("?")[0] + "";  // add only ONE slash at the end

  
  // ✅ CORRECT canonical URL
  // const canonicalUrl = `https://martechspacecastle.com${router.asPath.split("?")[0]}`;


  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Aos.init();
    const timer = setTimeout(() => setLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Head>
        {/* ✅ Canonical tag */}
        <link rel="canonical" key="canonical" href={canonicalUrl} />
      </Head>

      {loading ? <Loader /> : children}
      <ScrollToTop />
      {/* <WhatsAppIcon /> */}
    </>
  );
};

export default Wrapper;
