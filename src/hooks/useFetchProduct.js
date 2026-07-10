import { useFetchReducer } from "@/reducers/useFetchReducer";
import { db } from "@/services/firebase";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { useEffect } from "react";

const initialState = {
  product: null,
  error: null,
  loading: false,
};


export const useFetchProduct = ({ slug }) => {
  const [state, dispatch] = useFetchReducer(initialState, "product");


  useEffect(() => {

    let cancelled = false;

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
        if (!cancelled) {
          dispatch({ type: "SUCCESS", payload: product });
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
  }, [slug, dispatch]);
  return { state, dispatch };
};
