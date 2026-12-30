import Hero from "../components/Hero";
import Card from "../components/Card";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">
            <p className="text-purple-600 font-semibold">
              WHAT NEXORA OFFERS
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Everything You Need to Stay Productive
            </h2>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Organize your tasks, manage your time and make
              meaningful progress with intelligent productivity tools.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card
              title="Smart Task Management"
              description="Create, organize and prioritize your tasks. Keep track of deadlines and stay on top of your responsibilities."
            />

            <Card
              title="AI Schedule Optimizer"
              description="Get intelligent suggestions to improve your daily schedule and make better use of your available time."
            />

            <Card
              title="Focus & Productivity"
              description="Build better routines, track your focus sessions and understand your productivity patterns."
            />
          </div>

        </div>
      </section>
    </>
  );
}