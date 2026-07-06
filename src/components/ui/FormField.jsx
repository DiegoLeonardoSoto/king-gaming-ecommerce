export default function FormField({
  label,
  name,
  type = "text",
  placeholder,
  register,
  error,
  disabled = false,
  ...rest
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-heading text-background mb-1"
      >
        {label}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        {...register(name)}
        {...rest}
        className={`w-full px-4 py-3 rounded-md border text-background font-body text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors ${
          disabled
            ? "bg-surface text-text-secondary cursor-not-allowed border-text-secondary/30"
            : "border-text-secondary/30"
        } ${error ? "border-danger" : ""}`}
      />
      {error && (
        <p className="text-danger text-xs mt-1 font-body">{error.message}</p>
      )}
    </div>
  );
}
