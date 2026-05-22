import FeatureCard from "./FeatureCard";

export default function Features() {
  return (
    <section className="px-8 py-24">
      <div className="text-center mb-16">
        <p className="text-green-400 mb-3">
          FEATURES
        </p>

        <h2 className="text-4xl font-bold">
          Everything You Need To Learn English
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard
          emoji="🎤"
          title="Speaking Practice"
          description="Practice English speaking with AI."
        />

        <FeatureCard
          emoji="✍️"
          title="Grammar Correction"
          description="Fix mistakes instantly with AI."
        />

        <FeatureCard
          emoji="📚"
          title="Vocabulary"
          description="Learn new daily English words."
        />

        <FeatureCard
          emoji="📈"
          title="Progress Tracking"
          description="Track your learning journey."
        />
      </div>
    </section>
  );
}
