import { useEffect, useReducer } from "react";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/services/firebase";

const initialState = {
  orders: [],
  loading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true, error: null };
    case "SUCCESS":
      return { orders: action.payload, loading: false, error: null };
    case "ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export function useOrders(user) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    if (!user?.uid) {
      dispatch({ type: "SUCCESS", payload: [] });
      return;
    }

    let cancelled = false;

    const fetchOrders = async () => {
      dispatch({ type: "LOADING" });
      try {
        const ordersRef = collection(db, "users", user.uid, "orders");
        const q = query(ordersRef, orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const fetched = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        if (!cancelled) {
          dispatch({ type: "SUCCESS", payload: fetched });
        }
      } catch (err) {
        if (!cancelled) {
          dispatch({ type: "ERROR", payload: err });
        }
      }
    };

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, [user?.uid]);

  return state;
}
