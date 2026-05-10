import {
  CheckCircle2,
  Clock,
  AlertCircle,
  FolderKanban,
  TrendingUp,
  Users,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TaskPriority, TaskStatus, TaskWithRelations } from "@/lib/types";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export function MetricCard({
  title,
  value,
  description,
  icon,
  trend,
}: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {(description || trend) && (
          <div className="flex items-center gap-2 mt-1">
            {trend && (
              <span
                className={cn(
                  "flex items-center text-xs font-medium",
                  trend.isPositive ? "text-green-600" : "text-red-600"
                )}
              >
                <TrendingUp
                  className={cn(
                    "h-3 w-3 mr-1",
                    !trend.isPositive && "rotate-180"
                  )}
                />
                {trend.value}%
              </span>
            )}
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface DashboardMetricsProps {
  totalProjects: number;
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
  teamMembers: number;
}

export function DashboardMetrics({
  totalProjects,
  totalTasks,
  completedTasks,
  overdueTasks,
  teamMembers,
}: DashboardMetricsProps) {
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        title="Total Projects"
        value={totalProjects}
        description="Active projects"
        icon={<FolderKanban className="h-4 w-4" />}
      />
      <MetricCard
        title="Total Tasks"
        value={totalTasks}
        description={`${completionRate}% completed`}
        icon={<CheckCircle2 className="h-4 w-4" />}
        trend={{ value: 12, isPositive: true }}
      />
      <MetricCard
        title="Overdue Tasks"
        value={overdueTasks}
        description="Needs attention"
        icon={<AlertCircle className="h-4 w-4" />}
      />
      <MetricCard
        title="Team Members"
        value={teamMembers}
        description="Active users"
        icon={<Users className="h-4 w-4" />}
      />
    </div>
  );
}

const priorityColors: Record<TaskPriority, string> = {
  LOW: "bg-slate-100 text-slate-700",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-amber-100 text-amber-700",
  CRITICAL: "bg-red-100 text-red-700",
};

const statusColors: Record<TaskStatus, string> = {
  TODO: "bg-slate-100 text-slate-700",
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  IN_REVIEW: "bg-purple-100 text-purple-700",
  DONE: "bg-green-100 text-green-700",
};

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        priorityColors[priority]
      )}
    >
      {priority.replace("_", " ")}
    </span>
  );
}

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        statusColors[status]
      )}
    >
      {status.replace("_", " ")}
    </span>
  );
}

interface TaskListProps {
  tasks: TaskWithRelations[];
  title: string;
  emptyMessage?: string;
}

export function TaskList({
  tasks,
  title,
  emptyMessage = "No tasks found",
}: TaskListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {tasks.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">
            {emptyMessage}
          </p>
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between rounded-lg border border-border p-3 hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-muted-foreground">
                      {task.project?.key}-{task.taskNumber}
                    </span>
                    <h4 className="text-sm font-medium truncate">
                      {task.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusBadge status={task.status} />
                    <PriorityBadge priority={task.priority} />
                    {task.dueDate && (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                {task.assignee && (
                  <div className="flex items-center gap-2 ml-4">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                      {task.assignee.firstName[0]}
                      {task.assignee.lastName[0]}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface StatusDistributionProps {
  tasksByStatus: Record<TaskStatus, number>;
}

export function StatusDistribution({ tasksByStatus }: StatusDistributionProps) {
  const total = Object.values(tasksByStatus).reduce((a, b) => a + b, 0);

  const statuses: { key: TaskStatus; label: string; color: string }[] = [
    { key: "TODO", label: "To Do", color: "bg-slate-500" },
    { key: "IN_PROGRESS", label: "In Progress", color: "bg-blue-500" },
    { key: "IN_REVIEW", label: "In Review", color: "bg-purple-500" },
    { key: "DONE", label: "Done", color: "bg-green-500" },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Task Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Progress bar */}
        <div className="flex h-4 w-full overflow-hidden rounded-full bg-muted">
          {statuses.map((status) => {
            const percentage =
              total > 0 ? (tasksByStatus[status.key] / total) * 100 : 0;
            if (percentage === 0) return null;
            return (
              <div
                key={status.key}
                className={cn(status.color, "transition-all")}
                style={{ width: `${percentage}%` }}
              />
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {statuses.map((status) => (
            <div key={status.key} className="flex items-center gap-2">
              <div className={cn("h-3 w-3 rounded-full", status.color)} />
              <span className="text-xs text-muted-foreground">
                {status.label}
              </span>
              <span className="ml-auto text-xs font-medium">
                {tasksByStatus[status.key]}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
