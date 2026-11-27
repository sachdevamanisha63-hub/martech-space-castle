import TagManager from 'react-gtm-module';

export const tagManager = () => {
  TagManager.initialize({ gtmId: 'GTM-T8N6NWJ8' }); 
};


// gtm.js
// import { useEffect } from 'react';
// import { useRouter } from 'next/router';
// import  { GTM_ID } from './config'; // Replace with your GTM container ID

// export const GTMPageView = (url) => {
//   window.dataLayer.push({
//     event: 'pageview',
//     page: url,
//   });
// };

// const TagManager = () => {
//   const router = useRouter();

//   useEffect(() => {
//     const handleRouteChange = (url) => {
//       GTMPageView(url);
//     };

//     router.events.on('routeChangeComplete', handleRouteChange);
//     return () => {
//       router.events.off('routeChangeComplete', handleRouteChange);
//     };
//   }, [router.events]);

//   return null;
// };

// export default TagManager;
