import { db } from "@/services/firebase";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { useEffect } from "react";
import { useReducer } from "react";

const initialState = {
  product: null,
  error: null,
  loading: false,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true };
    case "SUCCESS":
      return { ...state, product: action.payload, loading: false };
    case "ERROR":
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
};

export const useFetchProduct = ({ slug }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  console.log(slug);
  useEffect(() => {
    const fetchProducts = async () => {
      dispatch({ type: "LOADING" });
      const q = query(
        collection(db, "products"),
        where("slug", "==", slug),
        limit(1),
      );
      try {
        const snapShot = await getDocs(q);

        const product = snapShot.docs[0]
          ? { id: snapShot.docs[0].id, ...snapShot.docs[0].data() }
          : null;
        dispatch({ type: "SUCCESS", payload: product });
      } catch (e) {
        dispatch({ type: "ERROR", payload: e.message });
      }
    };

    fetchProducts();
  }, [slug]);
  return { state, dispatch };
};
