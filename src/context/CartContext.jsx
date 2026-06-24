"use client"; // Next.js mein context ke liye yeh likhna zaroori hai

import { createContext, useState, useReducer } from "react";

// 1. Dono Contexts ko create kar liya
const offCanvasContext = createContext();
const CartContext = createContext(); // ✨ Cart ke data ke liye naya context

// 2. Cart ki shuruati halat (Khaali Basket)
const initialCartState = [];

// 3. Cart ka Manager (Reducer) - Jo check karega ke kya action lena hai
const cartReducer = (state, action) => {
    console.log("Cart Reducer received action:", action); // Debugging ke liye
    if (action.type === "ADD_TO_CART") {
        // Purani basket wale saaman ke sath naya saaman (action.payload) mila kar return kar dega
        return [...state, action.payload];
    }
    else if (action.type === "REMOVE_FROM_CART") {  
        // Jo item hatana hai uske alawa baaki sab wapas de dega
     const newState = state.filter(item => item.id !== action.payload.id);
     return newState;
    }
else if (action.type === "CLEAR_CART") {
    return initialCartState; // Basket ko bilkul khaali kar dega
}
    return state;
};

// 4. Main Provider Component
export function OffCanvasProvider({ children }) {
    // Open/Close ki state
    const [isOpenCanvas, setOpenCanvas] = useState(false);

    // ✨ Cart ke data ki state (useReducer ke sath)
    const [state, dispatch] = useReducer(cartReducer, initialCartState);

    return (
        // Hum dono contexts ke providers ko ek doosre ke andar wrap kar ke bhej rahe hain
        <offCanvasContext.Provider value={{ isOpenCanvas, setOpenCanvas }}>
            <CartContext.Provider value={{ state, dispatch }}>
                {children}
            </CartContext.Provider>
        </offCanvasContext.Provider>
    );
}

// 5. Saari cheezon ko export kar dete hain taake baqi files use kar saken
export { offCanvasContext, CartContext };