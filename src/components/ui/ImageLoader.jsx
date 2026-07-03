import { IconLoader2 } from "@tabler/icons-react";

export default function ImageLoader({ size = 36, className = "" }) {
  return (
    <div
      className={`absolute inset-0 z-20 flex items-center justify-center bg-surface/60 rounded-md ${className}`}
    >
      <IconLoader2 className="animate-spin text-brand" size={size} />
    </div>
  );
}
