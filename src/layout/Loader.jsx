import preloaderImg from '../../public/assets/img/logo/Martech-Logo-Icon.png';
import Image from 'next/image';
const Loader = ({
  icon,
  classname
}) => {
  return <>
      <div className={`preloader ${classname ?? ''}`}>
        <div className="loading-container">
          <div className="loading" />
          <div id="loading-icon">
            <Image src={icon ?? preloaderImg} alt="Preloader Image" />
          </div>
        </div>
      </div>
    </>;
};
export default Loader;