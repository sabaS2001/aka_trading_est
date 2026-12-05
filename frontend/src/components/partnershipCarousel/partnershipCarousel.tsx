import { useEffect } from 'react';
import style from './partnershipCarousel.module.scss';

const PartnershipCarousel = () => {

  useEffect(() => {
    const Swiper = (window as any).Swiper;

    if (Swiper) {
      new Swiper('.mySwiper', {
        slidesPerView: 3,
        spaceBetween: 2,
        loop: true,

        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },

        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },

        breakpoints: {
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        },
      });
    }
  }, []);

  return (
    // id matches #partnerships in SCSS
    <div id={style.partnerships}>

      {/* Swiper classes must remain as plain strings since 
          Swiper.js needs to find them as global CSS classes */}
      <div className="swiper mySwiper">
        <div className="swiper-wrapper">

          {/* Slide 1 */}
          <div className="swiper-slide">
            <div className="d-flex flex-column align-items-center">
              <img
                src="../assets/images/partnerships/soudal.svg"
                alt="Soudal"
                width="250"
                height="300"
              />
            </div>
          </div>

          {/* Slide 2 */}
          <div className="swiper-slide">
            <div className="d-flex flex-column align-items-center">
              <img
                src="../assets/images/partnerships/everfast.svg"
                alt="Everfast"
                width="300"
                height="300"
              />
            </div>
          </div>

          {/* Slide 3 */}
          <div className="swiper-slide">
            <div className="d-flex flex-column align-items-center">
              <img
                src="../assets/images/partnerships/kronospan.svg"
                alt="Kronospan"
                width="300"
                height="300"
              />
            </div>
          </div>

          {/* Slide 4 */}
          <div className="swiper-slide">
            <div className="d-flex flex-column align-items-center">
              <img
                src="../assets/images/partnerships/jowat.png"
                alt="Jowat"
                width="300"
                height="300"
              />
            </div>
          </div>

          {/* Slide 5 */}
          <div className="swiper-slide">
            <div className="d-flex flex-column align-items-center">
              <img
                src="../assets/images/partnerships/samet.png"
                alt="Samet"
                width="300"
                height="300"
              />
            </div>
          </div>

        </div>

        {/* Navigation arrows - must stay as global classes for Swiper.js */}
        <div className="swiper-button-next"></div>
        <div className="swiper-button-prev"></div>

        {/* Pagination dots - must stay as global classes for Swiper.js */}
        <div className="swiper-pagination"></div>

      </div>
    </div>
  );
};

export default PartnershipCarousel;