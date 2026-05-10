import { AppShell } from "@/components/app-shell";
import {
  DashboardMetrics,
  TaskList,
  StatusDistribution,
} from "@/components/dashboard/metrics";
import {
  getTasksWithRelations,
  getProjectsWithRelations,
  mockUsers,
} from "@/lib/mock-data";
import { TaskStatus } from "@/lib/types";

export default function DashboardPage() {
  const tasks = getTasksWithRelations();
  const projects = getProjectsWithRelations();

  // Calculate metrics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "DONE").length;
  const now = new Date();
  const overdueTasks = tasks.filter(
    (t) => t.dueDate && new Date(t.dueDate) < now && t.status !== "DONE"
  ).length;

  // Task distribution by status
  const tasksByStatus: Record<TaskStatus, number> = {
    TODO: tasks.filter((t) => t.status === "TODO").length,
    IN_PROGRESS: tasks.filter((t) => t.status === "IN_PROGRESS").length,
    IN_REVIEW: tasks.filter((t) => t.status === "IN_REVIEW").length,
    DONE: tasks.filter((t) => t.status === "DONE").length,
  };

  // Recent tasks (last 5)
  const recentTasks = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 5);

  // Upcoming deadlines
  const upcomingDeadlines = tasks
    .filter((t) => t.dueDate && new Date(t.dueDate) >= now && t.status !== "DONE")
    .sort(
      (a, b) =>
        new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime()
    )
    .slice(0, 5);

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6">
        {/* Metrics Overview */}
        <DashboardMetrics
          totalProjects={projects.length}
          totalTasks={totalTasks}
          completedTasks={completedTasks}
          overdueTasks={overdueTasks}
          teamMembers={mockUsers.length}
        />

        {/* Charts and Task Lists */}
        <div className="grid gap-6 lg:grid-cols-2">
          <StatusDistribution tasksByStatus={tasksByStatus} />
          <TaskList
            tasks={recentTasks}
            title="Recent Activity"
            emptyMessage="No recent activity"
          />
        </div>

        {/* Upcoming Deadlines */}
        <TaskList
          tasks={upcomingDeadlines}
          title="Upcoming Deadlines"
          emptyMessage="No upcoming deadlines"
        />
      </div>
    </AppShell>
  );
}
