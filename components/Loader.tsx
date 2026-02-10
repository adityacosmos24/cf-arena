export default function Loader() {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-neutral-700"></div>
        <div className="absolute inset-0 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
}
