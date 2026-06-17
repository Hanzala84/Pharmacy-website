"use client"
import React from "react";
import Link from "next/link";
import { useState } from "react";
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  return (
    <>
      <nav className="bg-[#00bf63] text-white shadow-md">
        <div className="max-w-screen-xl mx-auto px-4 lg:px-6">
          
          {/* Navbar Container */}
          <div className="flex items-center justify-between h-[72px]">

            {/* Logo + Menu */}
            <div className="flex items-center gap-10">

              {/* Logo */}
              <div className="flex items-center">
                <Link href="/">
                  <img
                    className="h-14 w-auto object-contain"
                    src="/Green Purple Simple Pharmacy Logo.png"
                    alt="Logo"
                  />
                </Link>
              </div>

              {/* Desktop Menu */}
              <ul className="hidden lg:flex items-center gap-8 px-14 font-bold">
                <li>
                  <Link
                    href="/"
                    className="text-sm  font-medium hover:text-gray-200 transition"
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <Link
                    href="/best-sellers"
                    className="text-sm font-medium hover:text-gray-200 transition"
                  >
                    Best Sellers
                  </Link>
                </li>

                <li>
                  <Link
                    href="/gift-ideas"
                    className="text-sm font-medium hover:text-gray-200 transition"
                  >
                    Gift Ideas
                  </Link>
                </li>

                <li>
                  <Link
                    href="/deals"
                    className="text-sm font-medium hover:text-gray-200 transition"
                  >
                    Today's Deals
                  </Link>
                </li>

                <li>
                  <Link
                    href="/sell"
                    className="text-sm font-medium hover:text-gray-200 transition"
                  >
                    Sell
                  </Link>
                </li>
              </ul>
            </div>

            {/* Right Side */}
            <div className="flex items-end gap-4">

              {/* Cart */}
              <button
                type="button"
                className="p-2 rounded-full hover:bg-white/10 transition"
              >
                <svg
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312"
                  />
                </svg>
              </button>

              {/* Account */}
              <button
        
                type="button"
                className="p-2 rounded-full hover:bg-white/10 transition"
              >
                <svg
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeWidth="2"
                    d="M7 17v1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3Zm8-9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                  />
                </svg>
              </button>

              {/* Mobile Menu */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-md hover:bg-white/10 transition"
              >
                <svg
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                    d="M5 7h14M5 12h14M5 17h14"
                  />
                </svg>
              </button>
              <div  className={`${isMobileMenuOpen ? "block" : "hidden"} absolute top-[104px] right-0  z-10 w-auto divide-gray-100 overflow-hidden overflow-y-auto rounded-lg bg-white antialiased shadow dark:divide-gray-600 dark:bg-gray-700`}>
                <ul className="p-2 text-start text-sm font-medium text-gray-900 dark:text-white">
                  <li><a href="#" title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"> My Account </a></li>
                  <li><a href="#" title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"> My Orders </a></li>
                  <li><a href="#" title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"> Settings </a></li>
                  <li><a href="#" title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"> Favourites </a></li>
                  <li><a href="#" title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"> Delivery Addresses </a></li>
                  <li><a href="#" title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"> Billing Data </a></li>
                </ul>
                <div className="p-2 text-sm font-medium text-gray-900 dark:text-white">
                  <a href="#" title="" className="inline-flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600"> Sign Out </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;