export default function Hero() {
  return (
    <section className="text-center px-6 py-32">
      <p className="text-green-400 mb-4">
        AI Powered English Learning
      </p>

      <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-5xl mx-auto">
        Speak English Confidently
        With Your Personal AI Teacher
      </h1>

      <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto">
        Practice conversations, improve grammar, build vocabulary,
        and track your progress daily.
      </p>

      <div className="flex justify-center gap-4 mt-10">
        <button className="bg-white text-black px-6 py-3 rounded-full font-semibold">
          Start Learning
        </button>

        <button className="border border-zinc-700 px-6 py-3 rounded-full">
          Watch Demo
        </button>
      </div>
    </section>
  );
}
