import { useReducer } from "react";

export function useFetchReducer(initialState, dataKey = 'data') {


  const reducer = (state, action) => {
    switch (action.type) {
      case "LOADING":
        return { ...state, loading: true };
      case "SUCCESS":
        return { ...state, [dataKey]: action.payload, loading: false };
      case "ERROR":
        return { ...state, error: action.payload, loading: false };
      default:
        return state;
    }
  };

  return useReducer(reducer, initialState);
}
