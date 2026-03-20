const AppReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return { ...state, cart: [...state.cart, action.payload] };

    case "ADD_ORDER":
      return { ...state, orders: [...state.orders, action.payload] };

    case "CLEAR_CART":
      return { ...state, cart: [] };

    default:
      return state;
  }
};

export default AppReducer;