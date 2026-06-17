"use client"
import { useEffect } from "react";
import Swiper from "swiper";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function HeroSwiper() {
  const slides = [
    { image: "/hero1.png" },
    { image: "/hero2.png" },,
  ];

  useEffect(() => {
    new Swiper(".heroSwiper", {
      modules: [Pagination, Autoplay],

      loop: true,

      grabCursor: true,
      touchRatio: 1,
      simulateTouch: true,

      speed: 800,

      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },

      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });
  }, []);

  return (
    <div className="w-full h-[40%]">
      <div className="swiper heroSwiper h-full">
        <div className="swiper-wrapper">
          {slides.map((slide, i) => (
            <div
              key={i}
              className="swiper-slide flex items-center justify-center"
            >
              <img
                src={slide.image}
                className="h-[500px] w-full object-fit-cover"
                alt="slide"
              />
            </div>
          ))}
        </div>

 
      </div>
    </div>
  );
}