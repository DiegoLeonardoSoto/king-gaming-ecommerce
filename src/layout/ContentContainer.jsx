export default function ContentContainer({ children }) {
  return (
    <div className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between p-4">
      {children}
    </div>
  );
}
