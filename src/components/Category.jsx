"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";


const CATEGORIES = [
  { id: 1, name: "Intimate Essentials", img: "/images/intimate.png" },
  { id: 2, name: "Nebulizer", img: "/images/nebulizer.png" },
  { id: 3, name: "Derma", img: "/images/derma.png" },
  { id: 4, name: "Acne", img: "/images/acne.png" },
  { id: 5, name: "Feminine Care", img: "/images/feminine.png" },
  { id: 6, name: "Baby & Mother Care", img: "/images/baby.png" },
  { id: 7, name: "Cough & Cold", img: "/images/cough.png" },
];

function Category() {
  // Pure JS reference to hold the swiper instance
  const swiperRef = useRef(null);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">
          Shop by Category
        </h2>
        
    
        <div className="flex items-center gap-2">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 active:bg-gray-100 transition shadow-sm z-10"
            aria-label="Previous slide"
          >

            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 active:bg-gray-100 transition shadow-sm z-10"
            aria-label="Next slide"
          >
          
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

    
      <Swiper
        modules={[Navigation, Autoplay]}
        direction="horizontal"
        loop={true}
        spaceBetween={20}
        onBeforeInit={(swiper) => {
          // Hooking the Swiper instance up to our JS reference
          swiperRef.current = swiper;
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          320: { slidesPerView: 1.5, spaceBetween: 12 },
          480: { slidesPerView: 2, spaceBetween: 16 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 4, spaceBetween: 24 },
        }}
        className="category-swiper"
      >
        {CATEGORIES.map((cat) => (
          <SwiperSlide key={cat.id} className="pb-2">
            <div className="flex flex-col items-center justify-between bg-white border border-gray-200 rounded-2xl p-6 h-[260px] shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer">
              {/* Image Box */}
              <div className="flex-1 flex items-center justify-center w-full max-h-[140px] overflow-hidden">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="object-contain max-h-full max-w-full"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/150";
                  }}
                />
              </div>

              <h3 className="mt-4 text-center font-semibold text-gray-800 text-sm md:text-base line-clamp-2">
                {cat.name}
              </h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Category;