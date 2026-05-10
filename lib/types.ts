// Types for the Task Management System

export type UserRole = "ADMIN" | "MANAGER" | "DEVELOPER";
export type TaskStatus = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";
export type TaskPriority = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string | null;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description?: string | null;
  key: string;
  startDate: Date;
  endDate?: Date | null;
  isArchived: boolean;
  ownerId: string;
  owner?: User;
  members?: ProjectMember[];
  boards?: Board[];
  tasks?: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectMember {
  id: string;
  role: UserRole;
  joinedAt: Date;
  userId: string;
  user?: User;
  projectId: string;
  project?: Project;
}

export interface Board {
  id: string;
  name: string;
  description?: string | null;
  isDefault: boolean;
  projectId: string;
  project?: Project;
  columns?: Column[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Column {
  id: string;
  name: string;
  order: number;
  color?: string | null;
  boardId: string;
  board?: Board;
  tasks?: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  taskNumber: number;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date | null;
  estimatedHours?: number | null;
  order: number;
  projectId: string;
  project?: Project;
  columnId?: string | null;
  column?: Column | null;
  assigneeId?: string | null;
  assignee?: User | null;
  creatorId: string;
  creator?: User;
  comments?: Comment[];
  attachments?: Attachment[];
  parentId?: string | null;
  parent?: Task | null;
  subtasks?: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Comment {
  id: string;
  content: string;
  taskId: string;
  task?: Task;
  authorId: string;
  author?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface Attachment {
  id: string;
  filename: string;
  url: string;
  size: number;
  mimeType: string;
  taskId: string;
  task?: Task;
  uploaderId: string;
  uploader?: User;
  createdAt: Date;
}

// Extended types for UI
export interface TaskWithRelations extends Task {
  project: Project;
  assignee: User | null;
  creator: User;
  column: Column | null;
  comments: Comment[];
  attachments: Attachment[];
}

export interface ProjectWithRelations extends Project {
  owner: User;
  members: (ProjectMember & { user: User })[];
  boards: Board[];
  _count?: {
    tasks: number;
    members: number;
  };
}

export interface BoardWithRelations extends Board {
  columns: (Column & { tasks: TaskWithRelations[] })[];
}

// Dashboard metrics
export interface DashboardMetrics {
  totalProjects: number;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  overdueTasks: number;
  tasksByStatus: Record<TaskStatus, number>;
  tasksByPriority: Record<TaskPriority, number>;
  recentTasks: TaskWithRelations[];
  upcomingDeadlines: TaskWithRelations[];
}
