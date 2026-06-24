"use client"
import HeroSwiper from '@/components/HeroSlidder'
import React from 'react'
import Category from '@/components/Category'
import Image from 'next/image'
import ProductSlider from '@/components/ProductSlider'
import { useContext } from 'react'
import { offCanvasContext } from '@/context/CartContext'
import CartSidebar from '@/components/Cart'
function page() {
  const { isOpenCanvas, setOpenCanvas } = useContext(offCanvasContext);

  // 2. Console par check karna
  console.log("Current state of canvas:", isOpenCanvas); 
  // Shuru mein yeh terminal/browser console par 'false' dikhayega
  return (
    <div className="w-full flex flex-col gap-10">
      <HeroSwiper />
      <Category />
   <CartSidebar/>

      
      <div className="w-full max-w-6xl mx-auto px-4 flex flex-col gap-6">
        
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
      
          <div className="relative w-full overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 bg-gray-50 aspect-[21/10]">
            <Image
              src="/SMall20Sunscreen.webp"
              alt="Protect the skin you're in"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="relative w-full overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 bg-gray-50 aspect-[21/10]">
            <Image
              src="/Small20Multi.webp"
              alt="Better health begins everyday"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

        </div>

       
        <div className="relative w-full overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-md transition-all duration-300 bg-gray-50 aspect-[4/1] md:aspect-[5/1]">
          <Image
            src="/Gemini_Generated_Image_a55ana55ana55ana.png"
            alt="Order now from Dvago"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

      </div>
      <ProductSlider/>
    
    </div>
  )
}

export default page