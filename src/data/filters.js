import categories from "./categories";

const categoryFilter = {
  name: "category",
  label:"Categoría",
  options: [
    { label: "Todas", value: null },
    ...categories.map(({ id, label }) => ({ label, value: id })),
  ],
};

const priceFilter = {
  name: "price",
  label:"Precio",
  keys: ["min", "max"],
  options: [
    { label: "Todos los precios", value: null },
    { label: "Hasta $50.000", value: { max: 50000 } },
    { label: "$50.000 - $100.000", value: { min: 50000, max: 100000 } },
    { label: "$100.000 - $200.000", value: { min: 100000, max: 200000 } },
    { label: "Más de $200.000", value: { min: 200000 } },
  ],
};

const orderByFilter = {
  name: "orderBy",
  label:"Ordenar",
  options: [
    { label: "Sin ordenar", value: null },
    { label: "Menor a mayor", value: "asc" },
    { label: "Mayor a menor", value: "desc" },
  ],
};

export { categoryFilter, priceFilter, orderByFilter };
