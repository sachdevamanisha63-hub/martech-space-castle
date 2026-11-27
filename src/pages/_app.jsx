// import "@/src/styles/index.scss";
import "public/assets/scss/main.scss";
import 'aos/dist/aos.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import 'bootstrap/dist/css/bootstrap.min.css';
import "public/assets/css/bootstrap.min.css";
import BirdCursor from "../components/cutsom-cursor";
// import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';

if (typeof window !== "undefined") {
  require("bootstrap/dist/js/bootstrap");
}

export default function App({ Component, pageProps }) {
  // return <Component {...pageProps} />;

  return (
    <>
      {/* <TagManager /> */}
      {/* <Component {...pageProps} /> */}
      {/* <GoogleReCaptchaProvider reCaptchaKey="6Ld-lBgsAAAAAL1FYWLOjnDrzLqEKnctW2U7ZpmV"> */}
        <Component {...pageProps} />
        <BirdCursor/>
      {/* </GoogleReCaptchaProvider> */}
    </>
  );
}
