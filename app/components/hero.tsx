"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { heroSwiperConfig } from "../js/swiper";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

export default function Hero() {
  return (
    <section className="hero-section" id="home">

      <div className="hero-content">

       

       <div className="container">
        <Swiper
  className="swiper-hero"
  {...heroSwiperConfig}
>
  <SwiperSlide>
    <div className="swiper-card">
      <img src="/assets/images/2.jpg" alt="Business Loan" loading="lazy" />

      <div className="text-content">
        <h2>Business Loan</h2>
        <p>
          Explore business financing options through our channel.
        </p>
        <a className="Explore-btn" href="#explore">
          Explore Now
        </a>
      </div>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className="swiper-card">
      <img src="/assets/images/business-loan-banner.jpg" alt="Personal Loan"  loading="lazy"/>

      <div className="text-content">
        <h2>Personal Loan</h2>
        <p>Discover flexible financing options for your needs.</p>
        <a className="Explore-btn" href="#explore">
          Explore Now
        </a>
      </div>
    </div>
  </SwiperSlide>

  <SwiperSlide>
    <div className="swiper-card">
      <img src="/assets/images/home-loan-banner.jpg" alt="Personal Loan" loading="lazy" />

      <div className="text-content">
        <h2>Personal Loan</h2>
        <p>Discover flexible financing options for your needs.</p>
        <a className="Explore-btn" href="#explore">
          Explore Now
        </a>
      </div>
    </div>
  </SwiperSlide>
</Swiper>

       </div>
      </div>

    </section>
  );
}