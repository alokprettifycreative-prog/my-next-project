"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { heroSwiper2Config } from "../js/swiper";
import { heroSwiperConfig } from "../js/swiper";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";


export default function Contact() {
  return (
    <section className="contact-section section" id="contact">

    <div className="container">
      <div className="heading">
        <h2>The Right Loan for Every Important Milestone.</h2>
        <p>From buying your first home to expanding your business or funding higher education, find suitable financing options with personalised assistance and transparent guidance at every step</p>
         </div>


        <Swiper
        className="swiper-contact-us"
        {...heroSwiper2Config}
      >
        <SwiperSlide>
          <div className="swiper-card">
            <div className="icon">
              <img src="/>assets/icon/collateralised-lending-icon.png" alt=""  loading="lazy"/>

            </div>
            <div className="bottom-text">
              <h4>Loan Against Property</h4>
              <p>Turn Property Value into ral dreams</p>
              <a className="about-btn" href="">Apply Now</a>

            </div>

            
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="swiper-card">
            <div className="icon">
              <img src="/assets/icon/corporate-lending-icon.png" alt=""  loading="lazy"/>

            </div>
            <div className="bottom-text">
             <h4>Loan Against Property</h4>
              <p>Turn Property Value into ral dreams</p>
              <a className="about-btn" href="">Apply Now</a>

            </div>

            
          </div>
        </SwiperSlide>

          <SwiperSlide>
          <div className="swiper-card">
            <div className="icon">
              <img src="/assets/icon/msme-icon.png" alt="" loading="lazy" />

            </div>
            <div className="bottom-text">
             <h4>Loan Against Property</h4>
              <p>Turn Property Value into ral dreams</p>
              <a className="about-btn" href="">Apply Now</a>

            </div>

            
          </div>
        </SwiperSlide>

          <SwiperSlide>
          <div className="swiper-card">
            <div className="icon">
              <img src="/assets/icon/real-estate-lending-icon.png" alt=""  loading="lazy" />

            </div>
            <div className="bottom-text">
             <h4>Loan Against Property</h4>
              <p>Turn Property Value into ral dreams</p>
              <a className="about-btn" href="">Apply Now</a>

            </div>

            
          </div>
        </SwiperSlide>

          <SwiperSlide>
          <div className="swiper-card">
            <div className="icon">
              <img src="/assets/icon/working-capital-icon.png" alt="" loading="lazy"  />

            </div>
            <div className="bottom-text">
              <h4>Loan Against Property</h4>
              <p>Turn Property Value into ral dreams</p>
              <a className="about-btn" href="">Apply Now</a>

            </div>

            
          </div>
        </SwiperSlide>

        
      </Swiper>



     
    </div>


      
    </section>
  );
}
