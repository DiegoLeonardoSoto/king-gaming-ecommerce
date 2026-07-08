const defaultOptions = {
  day: "numeric",
  month: "long",
  year: "numeric",
};

export function formatDate(timestamp, options = defaultOptions) {
  if (!timestamp) return "—";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString("es-AR", options);
}
