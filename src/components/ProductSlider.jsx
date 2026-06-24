"use client";

import React, { useRef, useEffect, useContext, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { offCanvasContext, CartContext } from "@/context/CartContext";
import Supabase from "@/config/Supabase";
import "swiper/css";
import "swiper/css/autoplay";

function Category() {
  const [products, setProducts] = useState([]);
  const { setOpenCanvas } = useContext(offCanvasContext);
  const { dispatch } = useContext(CartContext);
  const swiperRef = useRef(null);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    const { data, error } = await Supabase.from("Products").select("*");
    if (!error && data) {
      setProducts(data);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Header and Custom Navigation */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">
          Featured Products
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

      {/* Slider */}
      <Swiper
        modules={[Navigation, Autoplay]}
        direction="horizontal"
        loop={products.length > 4} // Only loop if there are enough items
        spaceBetween={20}
        onBeforeInit={(swiper) => {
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
        {products?.map((cat) => (
          <SwiperSlide key={cat.id} className="pb-2 h-auto">
            {/* Main Card Wrapper (Wrapped everything tightly inside here) */}
            <div className="flex flex-col items-center justify-between bg-white border border-gray-200 rounded-2xl p-4 min-h-[360px] h-full shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer">
              
              {/* Image Box */}
              <div className="flex-1 flex items-center justify-center w-full max-h-[140px] overflow-hidden mb-3">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="object-contain max-h-full max-w-full"
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/150";
                  }}
                />
              </div>

              {/* Text Context & Actions inside the card container */}
              <div className="text-center w-full mt-auto">
                <h3 className="font-semibold text-gray-800 text-sm md:text-base line-clamp-2">
                  {cat.name}
                </h3>
                <h6 className="mt-1 font-bold text-gray-900 text-sm md:text-base">
                  Rs {cat.price}
                </h6>
                <button 
                  onClick={(e) => {
                    e.stopPropagation(); // Prevents clicking the button from triggering card actions
                    dispatch({ type: "ADD_TO_CART", payload: cat }); 
                    setOpenCanvas(true); 
                  }} 
                  className="mt-3 w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Category;