function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-10">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-[6px] border-blue-200"></div>

        <div className="absolute inset-0 rounded-full border-[6px] border-transparent border-t-blue-600 animate-spin"></div>
      </div>

      <div className="text-blue-700 font-semibold text-lg animate-pulse">
        Translating...
      </div>
    </div>
  );
}

export default Spinner;