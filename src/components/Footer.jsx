"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

function Footer() {
  return (
    <footer className="w-full bg-[#5cb846] text-white py-12 px-6 md:px-12 mt-12 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6">
        
        {/* Column 1: Branding Logo & Socials */}
        <div className="md:col-span-4 flex flex-col gap-5">
          {/* Brand Logo Container */}
          <div className="relative w-[180px] h-[55px]">
            <Image
              src="/Green Purple Simple Pharmacy Logo.png" 
              alt="DVAGO Pharmacy & Wellness Experts"
              fill
              className="object-contain object-left"
              priority
            />
          </div>

          <p className="text-sm leading-relaxed max-w-xs opacity-90">
            Pakistan's most trusted pharmacy chain delivering nationwide.
          </p>

          {/* Social Links */}
          <div className="flex flex-col gap-2 mt-2">
            <span className="text-sm font-bold tracking-wide">Follow us</span>
            <div className="flex items-center gap-4 text-xl">
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="Facebook">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8H7v3h2v9h3v-9h3l.5-3H12V6c0-.5.5-1 1-1h2V2h-3a4 4 0 00-4 4v2z"/></svg>
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="X (Twitter)">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.2 2.4h3.3L14.3 11l8.5 11.3h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.3 2.4h6.9l4.7 6.3 5.3-6.3zm-1.2 17.5h1.8L7.1 4.1H5.2l11.8 15.8z"/></svg>
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="Instagram">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="YouTube">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.5 6.2c-.3-1.1-1.1-2-2.2-2.3C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.3.4C1.6 4.2.8 5.1.5 6.2 0 8.1 0 12 0 12s0 3.9.5 5.8c.3 1.1 1.1 2 2.2 2.3 1.9.4 9.3.4 9.3.4s7.4 0 9.3-.4c1.1-.3 1.9-1.2 2.2-2.3.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.5V8.5l6.5 3.5-6.5 3.5z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Column 2: Categories Links */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h3 className="text-base font-bold tracking-wide border-b border-white/20 pb-1">
            Categories
          </h3>
          <ul className="flex flex-col gap-2 text-sm opacity-90">
            <li><Link href="#" className="hover:underline transition-all">Medicine</Link></li>
            <li><Link href="#" className="hover:underline transition-all">A to Z Medicine</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Baby & Mother Care</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Nutrition & Supplements</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Food & Beverage</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Devices & Appliances</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Personal Care</Link></li>
            <li><Link href="#" className="hover:underline transition-all">OTC And Health Need</Link></li>
          </ul>
        </div>

        {/* Column 3: Navigate Links */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h3 className="text-base font-bold tracking-wide border-b border-white/20 pb-1">
            Navigate
          </h3>
          <ul className="flex flex-col gap-2 text-sm opacity-90">
            <li><Link href="#" className="hover:underline transition-all">Feedback</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Instant Order</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Deals</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Stores</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Brands</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Blogs</Link></li>
          </ul>
        </div>

        {/* Column 4: Support Links */}
        <div className="md:col-span-2 flex flex-col gap-3">
          <h3 className="text-base font-bold tracking-wide border-b border-white/20 pb-1">
            Support
          </h3>
          <ul className="flex flex-col gap-2 text-sm opacity-90">
            <li><Link href="#" className="hover:underline transition-all">FAQs</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Terms Of Service</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Shipping Policy</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Return Policy</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Refund Policy</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:underline transition-all">Careers</Link></li>
          </ul>
        </div>

        {/* Column 5: Contact Info */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <h3 className="text-base font-bold tracking-wide border-b border-white/20 pb-1">
            Contact Us
          </h3>
          
          <div className="flex flex-col gap-3 text-xs md:text-sm leading-snug opacity-90">
            <p>
              1st Floor, Plot No. 1 Shaheed-e-Millat Road, Modern Society MCHS, Karachi, Sindh 75100, Pakistan
            </p>
            
            <div className="flex flex-col gap-1 mt-1">
              <span className="font-bold">Phone:</span>
              <a href="tel:021111138246" className="hover:underline text-white font-medium">
                (021) 11 11 DVAGO (38246)
              </a>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-bold">Email:</span>
              <a href="mailto:feedback@dvago.pk" className="hover:underline text-white font-medium break-all">
                feedback@dvago.pk
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;