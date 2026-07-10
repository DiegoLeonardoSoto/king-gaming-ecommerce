import { useMemo } from "react";
import colorGroups from "@/data/colorGroup";

export function useColorsFacet(products) {
  const colors = useMemo(() => {
    const map = new Map();
    products.forEach((product) => {
      product.colors?.forEach((color) => {
        const group = colorGroups[color.hex] ?? "Otro";
        if (map.has(group)) {
          map.get(group).count++;
        } else {
          map.set(group, { name: group, hex: color.hex, count: 1 });
        }
      });
    });
    return [...map.values()];
  }, [products]);

  return { colors };
}
