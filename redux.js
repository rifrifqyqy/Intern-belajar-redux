//reducer

import { createStore } from "@reduxjs/toolkit";

const cartReducer = (state = { cart: [] }, action) => {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cart: [...state.cart, action.payload],
      };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    default:
      return state;
  }
};

//store
const store = createStore(cartReducer);
console.log("Initial State:", store.getState());
//subscribe
