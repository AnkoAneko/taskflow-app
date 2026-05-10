import { NextRequest, NextResponse } from "next/server";
import { getTasksWithRelations, mockTasks, mockUsers, mockProjects, mockColumns } from "@/lib/mock-data";
import { Task, TaskStatus, TaskPriority } from "@/lib/types";

// GET /api/tasks - List all tasks (with optional filters)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId");
  const status = searchParams.get("status") as TaskStatus | null;
  const priority = searchParams.get("priority") as TaskPriority | null;
  const assigneeId = searchParams.get("assigneeId");

  let tasks = getTasksWithRelations();

  if (projectId) {
    tasks = tasks.filter((t) => t.projectId === projectId);
  }
  if (status) {
    tasks = tasks.filter((t) => t.status === status);
  }
  if (priority) {
    tasks = tasks.filter((t) => t.priority === priority);
  }
  if (assigneeId) {
    tasks = tasks.filter((t) => t.assigneeId === assigneeId);
  }

  return NextResponse.json(tasks);
}

// POST /api/tasks - Create a new task
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      status = "TODO",
      priority = "MEDIUM",
      projectId,
      columnId,
      assigneeId,
      creatorId,
      dueDate,
      estimatedHours,
    } = body;

    if (!title || !projectId || !creatorId) {
      return NextResponse.json(
        { error: "Title, projectId, and creatorId are required" },
        { status: 400 }
      );
    }

    // Validate project exists
    const project = mockProjects.find((p) => p.id === projectId);
    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    // Get next task number for this project
    const projectTasks = mockTasks.filter((t) => t.projectId === projectId);
    const maxTaskNumber = projectTasks.length > 0
      ? Math.max(...projectTasks.map((t) => t.taskNumber))
      : 0;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      taskNumber: maxTaskNumber + 1,
      title,
      description: description || null,
      status,
      priority,
      dueDate: dueDate ? new Date(dueDate) : null,
      estimatedHours: estimatedHours || null,
      order: 0,
      projectId,
      columnId: columnId || null,
      assigneeId: assigneeId || null,
      creatorId,
      parentId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockTasks.push(newTask);

    // Return task with relations
    const taskWithRelations = {
      ...newTask,
      project,
      assignee: assigneeId ? mockUsers.find((u) => u.id === assigneeId) || null : null,
      creator: mockUsers.find((u) => u.id === creatorId)!,
      column: columnId ? mockColumns.find((c) => c.id === columnId) || null : null,
      comments: [],
      attachments: [],
    };

    return NextResponse.json(taskWithRelations, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
