export default function Ex5() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cyan-100">
      <div className="relative w-[250px] h-[150px] rounded-lg bg-cyan-200 p-4">
        <p className="text-black">Relative parent</p>
        <button className="absolute bottom-0 left-0 rounded-lg bg-cyan-500 p-2 text-white">
          Absolute child
        </button>
      </div>
    </div>
  );
}
