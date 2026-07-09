import { useReducer, useEffect } from "react";
import { cartContext } from "./cartContext";
import { formatPrice } from "@/utilities/formatPrice";

const CART_KEY = "king-cart-v2";

const getStoredCart = () => {
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const stored = getStoredCart();
const initialCart = {
  items: stored?.items ?? {},
  total: stored?.total ?? 0,
  quantity: stored?.quantity ?? 0,
  isOpen: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_CART":
      return { ...state, isOpen: action.payload };

    case "ADD_TO_CART": {
      const cartKey = `${action.payload.item.id}-${action.payload.selectedColor.name}`;

      if (state.items[cartKey]) {
        return {
          ...state,
          items: {
            ...state.items,
            [cartKey]: {
              ...state.items[cartKey],
              quantity:
                state.items[cartKey].quantity + action.payload.quantity,
            },
          },
          quantity: state.quantity + action.payload.quantity,
          total:
            state.total + action.payload.item.price * action.payload.quantity,
        };
      }

      return {
        ...state,
        items: {
          ...state.items,
          [cartKey]: {
            ...action.payload.item,
            cartKey,
            quantity: action.payload.quantity,
            selectedColor: action.payload.selectedColor,
          },
        },
        quantity: state.quantity + action.payload.quantity,
        total:
          state.total + action.payload.item.price * action.payload.quantity,
      };
    }

    case "REMOVE_FROM_CART": {
      const { [action.payload.cartKey]: deletedItem, ...newItems } =
        state.items;

      return {
        ...state,
        items: newItems,
        quantity: state.quantity - deletedItem.quantity,
        total: state.total - deletedItem.price * deletedItem.quantity,
      };
    }

    case "INCREASE_QUANTITY": {
      const item = state.items[action.payload.cartKey];
      if (!item) return state;

      return {
        ...state,
        items: {
          ...state.items,
          [action.payload.cartKey]: {
            ...item,
            quantity: item.quantity + 1,
          },
        },
        quantity: state.quantity + 1,
        total: state.total + item.price,
      };
    }

    case "DECREASE_QUANTITY": {
      const item = state.items[action.payload.cartKey];
      if (!item || item.quantity <= 1) return state;

      return {
        ...state,
        items: {
          ...state.items,
          [action.payload.cartKey]: {
            ...item,
            quantity: item.quantity - 1,
          },
        },
        quantity: state.quantity - 1,
        total: state.total - item.price,
      };
    }

    case "CLEAR_FROM_CART":
      return { ...state, items: {}, quantity: 0, total: 0 };

    default:
      return state;
  }
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialCart);

  useEffect(() => {
    localStorage.setItem(
      CART_KEY,
      JSON.stringify({
        items: state.items,
        total: state.total,
        quantity: state.quantity,
      }),
    );
  }, [state.items, state.total, state.quantity]);

  const addToCart = (item, quantity, selectedColor) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: { item, quantity, selectedColor },
    });
  };

  const removeFromCart = (cartKey) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: { cartKey } });
  };

  const openCart = () => {
    dispatch({ type: "TOGGLE_CART", payload: true });
  };

  const closeCart = () => {
    dispatch({ type: "TOGGLE_CART", payload: false });
  };

  const clearFromCart = () => {
    dispatch({ type: "CLEAR_FROM_CART" });
  };

  const increaseQuantity = (cartKey) => {
    dispatch({ type: "INCREASE_QUANTITY", payload: { cartKey } });
  };

  const decreaseQuantity = (cartKey) => {
    dispatch({ type: "DECREASE_QUANTITY", payload: { cartKey } });
  };

  return (
    <cartContext.Provider
      value={{
        cart: Object.values(state.items),
        isOpen: state.isOpen,
        isEmpty: state.quantity === 0,
        totalPriceCart: formatPrice(state.total),
        quantityCart: state.quantity,
        addToCart,
        openCart,
        closeCart,
        removeFromCart,
        clearFromCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </cartContext.Provider>
  );
};

export default CartProvider;
