import Card from "../components/Card";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-900">
          Welcome to Nexora AI!
        </h1>

        <p className="text-gray-600 mt-2">
          Here's an overview of your productivity.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <Card
            title="My Tasks"
            description="Organize your daily tasks and priorities."
            action="View Tasks"
          />

          <Card
            title="Daily Planner"
            description="Create and manage your daily schedule."
            action="View Planner"
          />

          <Card
            title="AI Optimizer"
            description="Get intelligent suggestions to improve your schedule."
            action="Optimize Schedule"
          />
        </div>
      </div>
    </main>
  );
}