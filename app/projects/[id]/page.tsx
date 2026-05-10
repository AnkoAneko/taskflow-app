"use client";

import { useState, use } from "react";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Users,
  Calendar,
  Settings,
  Plus,
  LayoutGrid,
  List,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AppShell } from "@/components/app-shell";
import { KanbanBoard } from "@/components/board/kanban-board";
import { TaskDetailDialog } from "@/components/tasks/task-detail-dialog";
import {
  getProjectById,
  getBoardWithRelations,
  mockUsers,
  currentUser,
} from "@/lib/mock-data";
import { TaskWithRelations, TaskPriority } from "@/lib/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface CreateTaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: {
    title: string;
    description: string;
    priority: TaskPriority;
    assigneeId: string | null;
  }) => void;
  columnName: string;
}

function CreateTaskDialog({
  open,
  onOpenChange,
  onSubmit,
  columnName,
}: CreateTaskDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [assigneeId, setAssigneeId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ title, description, priority, assigneeId });
    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setAssigneeId(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create New Task</DialogTitle>
            <DialogDescription>
              Adding task to column: {columnName}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the task..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={priority}
                  onValueChange={(value) => setPriority(value as TaskPriority)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="LOW">Low</SelectItem>
                    <SelectItem value="MEDIUM">Medium</SelectItem>
                    <SelectItem value="HIGH">High</SelectItem>
                    <SelectItem value="CRITICAL">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="assignee">Assignee</Label>
                <Select
                  value={assigneeId || "unassigned"}
                  onValueChange={(value) =>
                    setAssigneeId(value === "unassigned" ? null : value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    {mockUsers.map((user) => (
                      <SelectItem key={user.id} value={user.id}>
                        {user.firstName} {user.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Task</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const project = getProjectById(id);
  const board = getBoardWithRelations("board-1"); // Get the default board

  const [columns, setColumns] = useState(board?.columns || []);
  const [selectedTask, setSelectedTask] = useState<TaskWithRelations | null>(
    null
  );
  const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);

  if (!project) {
    notFound();
  }

  const handleAddTask = (columnId: string) => {
    setActiveColumnId(columnId);
    setIsCreateTaskOpen(true);
  };

  const handleCreateTask = (data: {
    title: string;
    description: string;
    priority: TaskPriority;
    assigneeId: string | null;
  }) => {
    if (!activeColumnId) return;

    const maxTaskNumber = columns
      .flatMap((c) => c.tasks)
      .reduce((max, t) => Math.max(max, t.taskNumber), 0);

    const newTask: TaskWithRelations = {
      id: `task-${Date.now()}`,
      taskNumber: maxTaskNumber + 1,
      title: data.title,
      description: data.description,
      status: "TODO",
      priority: data.priority,
      dueDate: null,
      estimatedHours: null,
      order: 0,
      projectId: project.id,
      project: project,
      columnId: activeColumnId,
      column: columns.find((c) => c.id === activeColumnId) || null,
      assigneeId: data.assigneeId,
      assignee: data.assigneeId
        ? mockUsers.find((u) => u.id === data.assigneeId) || null
        : null,
      creatorId: currentUser.id,
      creator: currentUser,
      comments: [],
      attachments: [],
      parentId: null,
      parent: null,
      subtasks: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setColumns((prev) =>
      prev.map((col) =>
        col.id === activeColumnId
          ? { ...col, tasks: [...col.tasks, newTask] }
          : col
      )
    );
  };

  const handleTaskClick = (task: TaskWithRelations) => {
    setSelectedTask(task);
    setIsTaskDetailOpen(true);
  };

  const activeColumn = columns.find((c) => c.id === activeColumnId);

  return (
    <AppShell title={project.name}>
      <div className="flex flex-col h-full -m-6">
        {/* Project Header */}
        <div className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/projects">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-semibold">{project.name}</h1>
                <span className="text-sm font-mono text-muted-foreground">
                  ({project.key})
                </span>
              </div>
              {project.description && (
                <p className="text-sm text-muted-foreground mt-0.5">
                  {project.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Team members */}
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {project.members.slice(0, 4).map((member) => (
                  <Avatar
                    key={member.id}
                    className="h-8 w-8 border-2 border-card"
                  >
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {member.user.firstName[0]}
                      {member.user.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <Button variant="outline" size="sm">
                <Users className="h-4 w-4 mr-2" />
                Manage Team
              </Button>
            </div>
            <Button variant="outline" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Board Tabs */}
        <Tabs defaultValue="board" className="flex-1 flex flex-col">
          <div className="border-b border-border bg-card px-6">
            <TabsList className="h-12 bg-transparent p-0">
              <TabsTrigger
                value="board"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
              >
                <LayoutGrid className="h-4 w-4 mr-2" />
                Board
              </TabsTrigger>
              <TabsTrigger
                value="list"
                className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
              >
                <List className="h-4 w-4 mr-2" />
                List
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent
            value="board"
            className="flex-1 overflow-hidden p-6 mt-0"
          >
            <KanbanBoard
              columns={columns}
              onColumnsChange={setColumns}
              onAddTask={handleAddTask}
              onTaskClick={handleTaskClick}
            />
          </TabsContent>

          <TabsContent value="list" className="flex-1 overflow-auto p-6 mt-0">
            <div className="rounded-lg border border-border">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Key
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Title
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Priority
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Assignee
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Due Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {columns.flatMap((col) =>
                    col.tasks.map((task) => (
                      <tr
                        key={task.id}
                        className="border-b border-border hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => handleTaskClick(task)}
                      >
                        <td className="px-4 py-3 text-sm font-mono text-muted-foreground">
                          {project.key}-{task.taskNumber}
                        </td>
                        <td className="px-4 py-3 text-sm font-medium">
                          {task.title}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                              task.status === "DONE"
                                ? "bg-green-100 text-green-700"
                                : task.status === "IN_PROGRESS"
                                ? "bg-blue-100 text-blue-700"
                                : task.status === "IN_REVIEW"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {task.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                              task.priority === "CRITICAL"
                                ? "bg-red-100 text-red-700"
                                : task.priority === "HIGH"
                                ? "bg-amber-100 text-amber-700"
                                : task.priority === "MEDIUM"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {task.priority}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          {task.assignee ? (
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className="bg-primary text-primary-foreground text-[10px]">
                                  {task.assignee.firstName[0]}
                                  {task.assignee.lastName[0]}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-sm">
                                {task.assignee.firstName}
                              </span>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              Unassigned
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">
                          {task.dueDate
                            ? new Date(task.dueDate).toLocaleDateString()
                            : "-"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Task Detail Dialog */}
      <TaskDetailDialog
        task={selectedTask}
        open={isTaskDetailOpen}
        onOpenChange={setIsTaskDetailOpen}
      />

      {/* Create Task Dialog */}
      <CreateTaskDialog
        open={isCreateTaskOpen}
        onOpenChange={setIsCreateTaskOpen}
        onSubmit={handleCreateTask}
        columnName={activeColumn?.name || ""}
      />
    </AppShell>
  );
}
