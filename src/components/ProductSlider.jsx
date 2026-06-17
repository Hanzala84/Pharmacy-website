"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";


const TOP_SELLING_PRODUCTS = [
  {
    id: 1,
    name: "Cac-1000 Plus Effervescent Orange...",
    img: "/images/cac1000.png",
    price: 330.00,
    oldPrice: null,
  },
  {
    id: 2,
    name: "Nutrilov Chocolate Brownie Granola Bar 45g",
    img: "/images/nutrilov-brownie.png",
    price: 210.00,
    oldPrice: null,
  },
  {
    id: 3,
    name: "Ponstan Oral Suspension 90ml",
    img: "/images/ponstan.png",
    price: 134.90,
    oldPrice: 142.00,
  },
  {
    id: 4,
    name: "Nutrilov Protein Peanut Butter & Chocolate Chip...",
    img: "/images/nutrilov-protein.png",
    price: 280.00,
    oldPrice: 300.00,
  },
  {
    id: 5,
    name: "Centrum Silver Multivitamin Tablets (1...",
    img: "/images/centrum.png",
    price: 1700.00,
    oldPrice: 2000.00,
  },
  {
    id: 6,
    name: "Rolip Eze Tablet 10/10mg (1 Box = 2 Strips) (1 Strip = ...",
    img: "/images/rolipeze.png",
    price: 437.50,
    oldPrice: 460.50,
  }
];

function ProductSlider() {
  const nextRef = useRef(null);
  const prevRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  
  // Track liked items using an object/dictionary state
  const [favorites, setFavorites] = useState({});

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handler to flip state between liked and unliked
  const toggleWishlist = (id) => {
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-green-600">
          Top Selling Items
        </h2>
        <button className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-semibold text-xs md:text-sm px-5 py-2 rounded-lg transition duration-200 uppercase tracking-wider shadow-sm">
          View All
        </button>
      </div>

      {/* Swiper Layout Container */}
      <div className="relative px-2">
        
        {/* Floating Green Next Button */}
        <button
          ref={nextRef}
          className="absolute right-[-15px] top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-green-500 text-white shadow-md hover:bg-green-600 active:bg-green-700 transition duration-200 disabled:opacity-0"
          aria-label="Next items"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        <button ref={prevRef} className="hidden" />

        <Swiper
          modules={[Navigation, Autoplay]}
          direction="horizontal"
          spaceBetween={16}
          key={mounted ? "loaded" : "loading"}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 12 },
            480: { slidesPerView: 2.5, spaceBetween: 14 },
            768: { slidesPerView: 4, spaceBetween: 16 },
            1024: { slidesPerView: 6, spaceBetween: 16 },
          }}
          className="w-full"
        >
          {TOP_SELLING_PRODUCTS.map((product) => {
            const isLiked = !!favorites[product.id];

            return (
              <SwiperSlide key={product.id} className="pb-4">
                <div className="flex flex-col bg-white rounded-2xl transition-all duration-200 group h-full">
                  
                  {/* Image Block */}
                  <div className="relative border border-gray-200 rounded-2xl p-4 w-full h-[180px] flex items-center justify-center bg-white shadow-sm group-hover:shadow-md transition-shadow">
                    
                    {/* Toggleable Wishlist Heart Button */}
                    <button 
                      onClick={() => toggleWishlist(product.id)}
                      className={`absolute top-3 right-3 z-10 p-1.5 rounded-full border transition-all shadow-sm ${
                        isLiked 
                          ? "bg-red-50 border-red-200 text-red-500 scale-105" 
                          : "bg-white border-gray-200 text-red-400 hover:bg-red-50"
                      }`}
                    >
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill={isLiked ? "currentColor" : "none"} 
                        viewBox="0 0 24 24" 
                        strokeWidth={2} 
                        stroke="currentColor" 
                        className="w-4 h-4 transition-transform duration-200 active:scale-75"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                    </button>

                    {/* Image Render */}
                    <div className="relative w-full h-full max-h-[130px] overflow-hidden">
                      <Image
                        src={product.img}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 30vw, 15vw"
                        className="object-contain"
                      />
                    </div>
                  </div>

                  {/* Product Info Description */}
                  <div className="mt-3 flex flex-col flex-1 px-1">
                    <h3 className="text-xs md:text-sm font-medium text-gray-700 line-clamp-2 min-h-[36px] leading-tight">
                      {product.name}
                    </h3>
                    
                    {/* Price Tag values */}
                    <div className="mt-2 flex flex-col justify-end">
                      <span className="text-sm md:text-base font-bold text-green-600">
                        Rs. {product.price.toLocaleString('en-PK', { minimumFractionDigits: 2 })}
                      </span>
                      {product.oldPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          Rs. {product.oldPrice.toLocaleString('en-PK', { minimumFractionDigits: 2 })}
                        </span>
                      )}
                    </div>
                  </div>

                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

      </div>
    </div>
  );
}

export default ProductSlider;