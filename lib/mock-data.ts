import {
  User,
  Project,
  Board,
  Column,
  Task,
  Comment,
  Attachment,
  ProjectMember,
  TaskWithRelations,
  ProjectWithRelations,
  BoardWithRelations,
} from "./types";

// Mock Users
export const mockUsers: User[] = [
  {
    id: "user-1",
    email: "admin@taskflow.com",
    firstName: "Alex",
    lastName: "Johnson",
    avatar: null,
    role: "ADMIN",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "user-2",
    email: "manager@taskflow.com",
    firstName: "Sarah",
    lastName: "Williams",
    avatar: null,
    role: "MANAGER",
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-05"),
  },
  {
    id: "user-3",
    email: "dev1@taskflow.com",
    firstName: "Michael",
    lastName: "Chen",
    avatar: null,
    role: "DEVELOPER",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "user-4",
    email: "dev2@taskflow.com",
    firstName: "Emily",
    lastName: "Davis",
    avatar: null,
    role: "DEVELOPER",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
];

// Current logged-in user (mock)
export const currentUser = mockUsers[0];

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: "proj-1",
    name: "E-Commerce Platform",
    description: "Building a modern e-commerce platform with Next.js and PostgreSQL",
    key: "ECOM",
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-06-30"),
    isArchived: false,
    ownerId: "user-1",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "proj-2",
    name: "Mobile App Backend",
    description: "API development for the mobile application",
    key: "MOB",
    startDate: new Date("2024-02-01"),
    endDate: new Date("2024-08-31"),
    isArchived: false,
    ownerId: "user-2",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
  {
    id: "proj-3",
    name: "Internal Dashboard",
    description: "Analytics dashboard for internal team use",
    key: "DASH",
    startDate: new Date("2024-03-01"),
    endDate: null,
    isArchived: false,
    ownerId: "user-1",
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-03-01"),
  },
];

// Mock Project Members
export const mockProjectMembers: (ProjectMember & { user: User })[] = [
  { id: "pm-1", role: "ADMIN", joinedAt: new Date("2024-01-01"), userId: "user-1", projectId: "proj-1", user: mockUsers[0] },
  { id: "pm-2", role: "MANAGER", joinedAt: new Date("2024-01-02"), userId: "user-2", projectId: "proj-1", user: mockUsers[1] },
  { id: "pm-3", role: "DEVELOPER", joinedAt: new Date("2024-01-03"), userId: "user-3", projectId: "proj-1", user: mockUsers[2] },
  { id: "pm-4", role: "DEVELOPER", joinedAt: new Date("2024-01-04"), userId: "user-4", projectId: "proj-1", user: mockUsers[3] },
  { id: "pm-5", role: "MANAGER", joinedAt: new Date("2024-02-01"), userId: "user-2", projectId: "proj-2", user: mockUsers[1] },
  { id: "pm-6", role: "DEVELOPER", joinedAt: new Date("2024-02-02"), userId: "user-3", projectId: "proj-2", user: mockUsers[2] },
];

// Mock Boards
export const mockBoards: Board[] = [
  {
    id: "board-1",
    name: "Development Board",
    description: "Main development kanban board",
    isDefault: true,
    projectId: "proj-1",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "board-2",
    name: "Sprint Board",
    description: "Current sprint tasks",
    isDefault: false,
    projectId: "proj-1",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "board-3",
    name: "API Development",
    description: "API endpoints tracking",
    isDefault: true,
    projectId: "proj-2",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
];

// Mock Columns
export const mockColumns: Column[] = [
  { id: "col-1", name: "Backlog", order: 0, color: "#6b7280", boardId: "board-1", createdAt: new Date(), updatedAt: new Date() },
  { id: "col-2", name: "To Do", order: 1, color: "#3b82f6", boardId: "board-1", createdAt: new Date(), updatedAt: new Date() },
  { id: "col-3", name: "In Progress", order: 2, color: "#f59e0b", boardId: "board-1", createdAt: new Date(), updatedAt: new Date() },
  { id: "col-4", name: "In Review", order: 3, color: "#8b5cf6", boardId: "board-1", createdAt: new Date(), updatedAt: new Date() },
  { id: "col-5", name: "Done", order: 4, color: "#22c55e", boardId: "board-1", createdAt: new Date(), updatedAt: new Date() },
];

// Mock Tasks
export const mockTasks: Task[] = [
  {
    id: "task-1",
    taskNumber: 1,
    title: "Setup project structure",
    description: "Initialize the Next.js project with TypeScript, Tailwind CSS, and Prisma",
    status: "DONE",
    priority: "HIGH",
    dueDate: new Date("2024-01-15"),
    estimatedHours: 4,
    order: 0,
    projectId: "proj-1",
    columnId: "col-5",
    assigneeId: "user-3",
    creatorId: "user-1",
    parentId: null,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "task-2",
    taskNumber: 2,
    title: "Design database schema",
    description: "Create Prisma schema for all entities including User, Project, Task, etc.",
    status: "DONE",
    priority: "CRITICAL",
    dueDate: new Date("2024-01-20"),
    estimatedHours: 8,
    order: 1,
    projectId: "proj-1",
    columnId: "col-5",
    assigneeId: "user-3",
    creatorId: "user-2",
    parentId: null,
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-18"),
  },
  {
    id: "task-3",
    taskNumber: 3,
    title: "Implement user authentication",
    description: "Build login, register, and password reset functionality with JWT tokens",
    status: "IN_PROGRESS",
    priority: "HIGH",
    dueDate: new Date("2024-02-01"),
    estimatedHours: 16,
    order: 0,
    projectId: "proj-1",
    columnId: "col-3",
    assigneeId: "user-4",
    creatorId: "user-1",
    parentId: null,
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-25"),
  },
  {
    id: "task-4",
    taskNumber: 4,
    title: "Create product listing page",
    description: "Build the main product catalog with filtering and pagination",
    status: "IN_REVIEW",
    priority: "MEDIUM",
    dueDate: new Date("2024-02-15"),
    estimatedHours: 12,
    order: 0,
    projectId: "proj-1",
    columnId: "col-4",
    assigneeId: "user-3",
    creatorId: "user-2",
    parentId: null,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-28"),
  },
  {
    id: "task-5",
    taskNumber: 5,
    title: "Shopping cart functionality",
    description: "Implement add to cart, update quantity, and remove items",
    status: "TODO",
    priority: "HIGH",
    dueDate: new Date("2024-02-28"),
    estimatedHours: 20,
    order: 0,
    projectId: "proj-1",
    columnId: "col-2",
    assigneeId: "user-4",
    creatorId: "user-1",
    parentId: null,
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
  },
  {
    id: "task-6",
    taskNumber: 6,
    title: "Payment integration",
    description: "Integrate Stripe payment gateway for checkout process",
    status: "TODO",
    priority: "CRITICAL",
    dueDate: new Date("2024-03-15"),
    estimatedHours: 24,
    order: 1,
    projectId: "proj-1",
    columnId: "col-2",
    assigneeId: null,
    creatorId: "user-2",
    parentId: null,
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-01-25"),
  },
  {
    id: "task-7",
    taskNumber: 7,
    title: "Order management system",
    description: "Build order tracking and management for admins",
    status: "TODO",
    priority: "MEDIUM",
    dueDate: new Date("2024-03-30"),
    estimatedHours: 16,
    order: 2,
    projectId: "proj-1",
    columnId: "col-1",
    assigneeId: null,
    creatorId: "user-1",
    parentId: null,
    createdAt: new Date("2024-01-28"),
    updatedAt: new Date("2024-01-28"),
  },
  {
    id: "task-8",
    taskNumber: 8,
    title: "API endpoint documentation",
    description: "Write comprehensive API documentation using Swagger",
    status: "IN_PROGRESS",
    priority: "LOW",
    dueDate: new Date("2024-02-20"),
    estimatedHours: 8,
    order: 1,
    projectId: "proj-1",
    columnId: "col-3",
    assigneeId: "user-3",
    creatorId: "user-2",
    parentId: null,
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-10"),
  },
];

// Mock Comments
export const mockComments: (Comment & { author: User })[] = [
  {
    id: "comment-1",
    content: "Started working on this. Will have the basic auth flow done by tomorrow.",
    taskId: "task-3",
    authorId: "user-4",
    author: mockUsers[3],
    createdAt: new Date("2024-01-26"),
    updatedAt: new Date("2024-01-26"),
  },
  {
    id: "comment-2",
    content: "Great progress! Make sure to add rate limiting for the login endpoint.",
    taskId: "task-3",
    authorId: "user-1",
    author: mockUsers[0],
    createdAt: new Date("2024-01-27"),
    updatedAt: new Date("2024-01-27"),
  },
  {
    id: "comment-3",
    content: "Review completed. A few minor CSS fixes needed.",
    taskId: "task-4",
    authorId: "user-2",
    author: mockUsers[1],
    createdAt: new Date("2024-01-29"),
    updatedAt: new Date("2024-01-29"),
  },
];

// Mock Attachments
export const mockAttachments: Attachment[] = [
  {
    id: "attach-1",
    filename: "database-diagram.png",
    url: "/attachments/database-diagram.png",
    size: 245000,
    mimeType: "image/png",
    taskId: "task-2",
    uploaderId: "user-3",
    createdAt: new Date("2024-01-18"),
  },
  {
    id: "attach-2",
    filename: "auth-flow-spec.pdf",
    url: "/attachments/auth-flow-spec.pdf",
    size: 1250000,
    mimeType: "application/pdf",
    taskId: "task-3",
    uploaderId: "user-1",
    createdAt: new Date("2024-01-10"),
  },
];

// Helper functions to get data with relations
export function getTasksWithRelations(): TaskWithRelations[] {
  return mockTasks.map((task) => ({
    ...task,
    project: mockProjects.find((p) => p.id === task.projectId)!,
    assignee: mockUsers.find((u) => u.id === task.assigneeId) || null,
    creator: mockUsers.find((u) => u.id === task.creatorId)!,
    column: mockColumns.find((c) => c.id === task.columnId) || null,
    comments: mockComments.filter((c) => c.taskId === task.id),
    attachments: mockAttachments.filter((a) => a.taskId === task.id),
  }));
}

export function getProjectsWithRelations(): ProjectWithRelations[] {
  return mockProjects.map((project) => ({
    ...project,
    owner: mockUsers.find((u) => u.id === project.ownerId)!,
    members: mockProjectMembers.filter((pm) => pm.projectId === project.id),
    boards: mockBoards.filter((b) => b.projectId === project.id),
    _count: {
      tasks: mockTasks.filter((t) => t.projectId === project.id).length,
      members: mockProjectMembers.filter((pm) => pm.projectId === project.id).length,
    },
  }));
}

export function getBoardWithRelations(boardId: string): BoardWithRelations | null {
  const board = mockBoards.find((b) => b.id === boardId);
  if (!board) return null;

  const tasksWithRelations = getTasksWithRelations();
  const columns = mockColumns
    .filter((c) => c.boardId === boardId)
    .sort((a, b) => a.order - b.order)
    .map((col) => ({
      ...col,
      tasks: tasksWithRelations.filter((t) => t.columnId === col.id).sort((a, b) => a.order - b.order),
    }));

  return {
    ...board,
    columns,
  };
}

export function getProjectById(projectId: string): ProjectWithRelations | null {
  const projects = getProjectsWithRelations();
  return projects.find((p) => p.id === projectId) || null;
}

export function getTaskById(taskId: string): TaskWithRelations | null {
  const tasks = getTasksWithRelations();
  return tasks.find((t) => t.id === taskId) || null;
}
