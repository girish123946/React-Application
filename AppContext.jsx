import { createContext, useReducer } from "react";
import AppReducer from "./AppReducer";

export const AppContext = createContext();

const initialState = {
  cart: [],
  orders: [],
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  const addToCart = (item) => {
    dispatch({ type: "ADD", payload: item });
  };

  const placeOrder = () => {
    dispatch({ type: "ADD_ORDER", payload: state.cart });
    dispatch({ type: "CLEAR_CART" });
  };

  return (
    <AppContext.Provider value={{
      cart: state.cart,
      orders: state.orders,
      addToCart,
      placeOrder
    }}>
      {children}
    </AppContext.Provider>
  );
};