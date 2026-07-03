import { useEffect, useMemo, useReducer } from "react";

const initialState = { selectedBrands: [] };

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_BRAND":
      return {
        ...state,
        selectedBrands: [...state.selectedBrands, action.payload],
      };
    case "DELETE_BRAND":
      return {
        ...state,
        selectedBrands: state.selectedBrands.filter(
          (b) => b !== action.payload,
        ),
      };
    case "CLEAR_BRANDS":
      return { ...state, selectedBrands: [] };
    default:
      return state;
  }
};

export function useBrandsFacet(products) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: "CLEAR_BRANDS" });
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (state.selectedBrands.length === 0) return products;
    return products.filter((p) => state.selectedBrands.includes(p.brand));
  }, [products, state.selectedBrands]);

  const toggleBrand = (brand, checked) => {
    dispatch({
      type: checked ? "ADD_BRAND" : "DELETE_BRAND",
      payload: brand,
    });
  };

  const isBrandChecked = (brand) => state.selectedBrands.includes(brand);

  const brands = useMemo(
    () => [...new Set(products.map((p) => p.brand))],
    [products],
  );

  return {
    brands,
    filteredProducts,
    isBrandChecked,
    toggleBrand,
  };
}
