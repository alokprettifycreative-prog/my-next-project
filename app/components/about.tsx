"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { heroSwiperConfig } from "../js/swiper";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

export default function About() {
  return (
    <section className="about-section section" id="about">

      <div className="about-content">

      <Swiper
        className="swiper-about-us"
        {...heroSwiperConfig}
      >
        <SwiperSlide>
          <div className="swiper-card">
            <img src="/assets/images/businss-loan-banner (1).jpg" alt="Business Loan" loading="lazy" />

            
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="swiper-card">
            <img src="/assets/images/home-loan.jpg" alt="Personal Loan" loading="lazy" />

          
          </div>
        </SwiperSlide>

        
      </Swiper>


        
      </div>

    </section>
  );
}