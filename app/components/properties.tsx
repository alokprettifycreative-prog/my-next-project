"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import { heroSwiper3Config } from "../js/swiper";

import type { SwiperOptions } from "swiper/types";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

export default function Properties() {
  return (
    <section className="properties-section section" id="properties">
      <div className="container">

     
      <div className="properties-heading">
       
        <h2 className="section-title">
          Loans Starting from 7.10%*
        </h2>
         <p className="gold-text">India’s Leading Banks & NBFCs on a single platform.</p>
      </div>

      <Swiper
  className="swiper-about-us-two"
  {...(heroSwiper3Config as SwiperOptions)}
>
        <SwiperSlide className="swiper-slide">
          <div className="swiper-card">
            <img src="/assets/images/federal-bank.jpg" alt="Business Loan" loading="lazy"/>

            
          </div>
        </SwiperSlide>

         <SwiperSlide className="swiper-slide">
          <div className="swiper-card">
            <img src="/assets/images/federal-bank.jpg" alt="Business Loan" loading="lazy"/>

            
          </div>
        </SwiperSlide>

         <SwiperSlide className="swiper-slide">
          <div className="swiper-card">
            <img src="/assets/images/federal-bank.jpg" alt="Business Loan" loading="lazy"/>

            
          </div>
        </SwiperSlide>

         <SwiperSlide className="swiper-slide">
          <div className="swiper-card">
            <img src="/assets/images/federal-bank.jpg" alt="Business Loan" loading="lazy" />

            
          </div>
        </SwiperSlide>

         <SwiperSlide className="swiper-slide">
          <div className="swiper-card">
            <img src="/assets/images/federal-bank.jpg" alt="Business Loan" loading="lazy" />

            
          </div>
        </SwiperSlide>

         <SwiperSlide className="swiper-slide">
          <div className="swiper-card">
            <img src="/assets/images/federal-bank.jpg" alt="Business Loan" loading="lazy" />

            
          </div>
        </SwiperSlide>

         <SwiperSlide className="swiper-slide">
          <div className="swiper-card">
            <img src="/assets/images/federal-bank.jpg" alt="Business Loan" loading="lazy" />

            
          </div>
        </SwiperSlide>

         


        
      </Swiper>

      <a className="Callback-btn" href="">Request A Callback</a>
      </div>


    

    </section>
  );
}
