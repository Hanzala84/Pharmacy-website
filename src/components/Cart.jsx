"use client";

import React from "react";
import { useContext } from "react";
import { offCanvasContext , CartContext } from "@/context/CartContext";
function CartSidebar() {
    const { isOpenCanvas, setOpenCanvas } = useContext(offCanvasContext);
    const { state , dispatch } = useContext(CartContext);
  // 💡 LOGIC PLACEHOLDERS (Inko baad mein apne Context se connect kar lena)
   // Sidebar dekhne ke liye abhi true rakha hai, baad mein 'isOpenCanvas' lagana
  const cartItems = [
    { id: 1, name: "Cac-1000 Plus Effervescent Orange", price: 330, img: "/images/cac1000.png" },
    { id: 2, name: "Nutrilov Chocolate Brownie Granola Bar", price: 210, img: "/images/nutrilov-brownie.png" },
  ];

  // Dummy close function
  const handleClose = () => {
  setOpenCanvas(false); 
  };

  return (
    <>
      {/* 1. BACKGROUND OVERLAY (Backdrop) */}
      <div
        onClick={handleClose}
        className={` fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ease-in-out ${
          isOpenCanvas ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* 2. MAIN SIDEBAR PANEL */}
      <div
        className={`fixed top-0 right-0 z-50 h-screen w-full sm:w-[400px] bg-white shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpenCanvas ? "translate-x-0" : "translate-x-full"
        }`}
      >
        
        {/* HEADER SECTION */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-xl">🛒</span>
            <h2 className="text-lg font-bold text-gray-800">Shopping Cart</h2>
            <span className="bg-blue-100 text-blue-600 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {state.length}
            </span>
          </div>
          
          {/* Close Cross Button */}
          <button
            onClick={handleClose}
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={4} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
{/* MIDDLE SECTION: ITEMS LIST */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* ✨ Agar state khali hai (0 items), toh empty cart dikhao */}
          {state.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-3">
              <span className="text-5xl">🛍️</span>
              <p className="font-medium text-gray-500">Your cart is empty</p>
            </div>
          ) : (
            // ✨ Agar items hain, toh .map chala kar unhein screen par dikhao
            <div className="divide-y divide-gray-100">
              {state.map((item, index) => (
                <div key={index} className="flex gap-4 py-4 items-center">
                  {/* Product Image */}
                  <div className="w-16 h-16 rounded-xl border border-gray-100 bg-gray-50 p-2 flex items-center justify-center shrink-0">
                    <img src={item.img} alt={item.name} className="max-h-full max-w-full object-contain" />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm text-gray-800 truncate">{item.name}</h4>
                    <p className="text-blue-600 font-semibold text-sm mt-0.5">Rs {item.price}.00</p>
                  </div>
                    <button onClick={() => {
                  dispatch({ type: "REMOVE_FROM_CART", payload: item});
                }} className="text-red-500 hover:text-red-700 text-sm font-medium">
                  Remove
                </button>   
                </div>
              

              ))}
            </div>
          )}
        </div>

        {/* FOOTER SECTION */}
        <div className="border-t border-gray-100 px-6 py-5 bg-gray-50">
          <div className="space-y-1.5 mb-5">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Shipping & Taxes</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="flex justify-between font-bold text-lg text-gray-800 pt-1 border-t border-dashed border-gray-200">
              <span>Total Amount:</span>
              <span className="text-blue-600">Rs 540.00</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <button className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 active:scale-[0.99] transition-all shadow-md shadow-blue-200 text-center text-sm">
              Proceed to Checkout →
            </button>
            <button onClick={() => dispatch({ type: "CLEAR_CART" })} className="w-full bg-transparent text-gray-500 py-2 rounded-xl text-xs font-medium hover:text-red-500 transition-colors text-center">
              Clear All Items
            </button>
          </div>
        </div>

      </div>
    </>
  );
}

export default CartSidebar;