import { useEffect, useReducer, useState, useMemo } from "react";
import {
  collection,
  query,
  orderBy,
  getDocs,
  getDoc,
  doc,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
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

function getEstimatedDelivery() {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d;
}

export function useOrders(user) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const estimatedDelivery = useMemo(() => getEstimatedDelivery(), []);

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

  async function createOrder({ cart, totalPriceCart, data }) {
    setIsSubmitting(true);

    const orderItems = cart.map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.productImages?.[0] || null,
      slug: item.slug || null,
      selectedColor: item.selectedColor || null,
    }));

    const orderData = {
      userId: user.uid,
      items: orderItems,
      total: totalPriceCart,
      shipping: {
        address: data.address,
        city: data.city,
        zip: data.zip,
      },
      payment: {
        cardName: data.cardName,
        cardLastFour: data.cardNumber.slice(-4),
      },
      status: "pending",
      estimatedDelivery: estimatedDelivery.toISOString(),
      createdAt: serverTimestamp(),
    };

    try {
      const docRef = await addDoc(
        collection(db, "users", user.uid, "orders"),
        orderData,
      );

      return { id: docRef.id, ...orderData };
    } finally {
      setIsSubmitting(false);
    }
  }

  async function fetchOrderById(orderId) {
    if (!user?.uid || !orderId) return null;

    const orderRef = doc(db, "users", user.uid, "orders", orderId);
    const snap = await getDoc(orderRef);
    if (!snap.exists()) return null;

    return { id: snap.id, ...snap.data() };
  }

  return {
    ...state,
    estimatedDelivery,
    createOrder,
    fetchOrderById,
    isSubmitting,
  };
}
