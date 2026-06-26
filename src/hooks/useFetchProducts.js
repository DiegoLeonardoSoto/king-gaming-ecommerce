import { db } from "@/services/firebase";
import { collection, getDocs, limit, query } from "firebase/firestore";
import { useEffect } from "react";
import { useReducer } from "react";

const initialState = {
  products: [],
  error: null,
  loading: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true };
    case "SUCCESS":
      return { ...state, products: action.payload, loading: false };
    case "ERROR":
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export const useFetchProducts = ({ queryParams }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const constraints = [];
    if (queryParams?.limit) constraints.push(limit(queryParams.limit));

    const fetchProducts = async () => {
      dispatch({ type: "LOADING" });
      const q = query(collection(db, "products"), ...constraints);
      try {
        const spanShot = await getDocs(q);
        const products = spanShot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        dispatch({ type: "SUCCESS", payload: products });
      } catch (e) {
        dispatch({ type: "ERROR", payload: e.message });
      }
    };

    fetchProducts();
  }, [queryParams?.limit]);

  return { state, dispatch };
};
