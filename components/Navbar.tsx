export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 border-b border-zinc-800">
      <h1 className="text-2xl font-bold">FluentAI</h1>

      <div className="flex gap-4">
        <button className="border border-zinc-700 px-5 py-2 rounded-full hover:bg-zinc-900 transition">
          Login
        </button>

        <button className="bg-green-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-green-300 transition">
          Get Started
        </button>
      </div>
    </nav>
  );
}
