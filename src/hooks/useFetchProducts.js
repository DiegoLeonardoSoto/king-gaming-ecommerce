import { useFetchReducer } from "@/reducers/useFetchReducer";
import { db } from "@/services/firebase";
import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { useEffect } from "react";

const initialState = {
  products: [],
  error: null,
  loading: false,
};


export const useFetchProducts = ({ filters, limit: productLimit } = {}) => {
  const [state, dispatch] = useFetchReducer(initialState, "products");


  useEffect(() => {

    let cancelled = false;

    const constraints = [];
    if (productLimit) constraints.push(limit(productLimit));

    if (filters) {
      if (filters.category)
        constraints.push(where("category", "==", filters.category));
      if (filters.min) constraints.push(where("price", ">=", +filters.min));
      if (filters.max) constraints.push(where("price", "<=", +filters.max));
      if (filters.orderBy) constraints.push(orderBy("price", filters.orderBy));
      if (filters.freeShipping)
        constraints.push(
          where("freeShipping", "==", filters.freeShipping === "true"),
        );
      if (filters.protectedPurchase)
        constraints.push(
          where(
            "protectedPurchase",
            "==",
            filters.protectedPurchase === "true",
          ),
        );
    }

    const fetchProducts = async () => {
      dispatch({ type: "LOADING" });
      const q = query(collection(db, "products"), ...constraints);
      try {
        const spanShot = await getDocs(q);
        const products = spanShot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        if (!cancelled) {
          dispatch({ type: "SUCCESS", payload: products });
        }
      } catch (e) {
        if (!cancelled) {
          dispatch({ type: "ERROR", payload: e.message });
        }
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };
  }, [productLimit, filters, dispatch]);

  return { state, dispatch };
};
