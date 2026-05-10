import { NextRequest, NextResponse } from "next/server";
import { getTaskById, mockTasks, mockUsers, mockColumns } from "@/lib/mock-data";

// GET /api/tasks/[id] - Get a single task
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const task = getTaskById(id);

  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(task);
}

// PUT /api/tasks/[id] - Update a task
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const taskIndex = mockTasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    const updatedTask = {
      ...mockTasks[taskIndex],
      ...body,
      updatedAt: new Date(),
    };

    // Handle date conversion
    if (body.dueDate) {
      updatedTask.dueDate = new Date(body.dueDate);
    }

    mockTasks[taskIndex] = updatedTask;

    // Return task with relations
    const task = mockTasks[taskIndex];
    const taskWithRelations = {
      ...task,
      assignee: task.assigneeId ? mockUsers.find((u) => u.id === task.assigneeId) || null : null,
      creator: mockUsers.find((u) => u.id === task.creatorId)!,
      column: task.columnId ? mockColumns.find((c) => c.id === task.columnId) || null : null,
    };

    return NextResponse.json(taskWithRelations);
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

// DELETE /api/tasks/[id] - Delete a task
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const taskIndex = mockTasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  mockTasks.splice(taskIndex, 1);

  return NextResponse.json({ message: "Task deleted successfully" });
}

// PATCH /api/tasks/[id] - Partial update (for status changes, drag-drop, etc.)
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const taskIndex = mockTasks.findIndex((t) => t.id === id);

    if (taskIndex === -1) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    // Only update provided fields
    Object.keys(body).forEach((key) => {
      if (body[key] !== undefined) {
        (mockTasks[taskIndex] as any)[key] = body[key];
      }
    });
    mockTasks[taskIndex].updatedAt = new Date();

    return NextResponse.json(mockTasks[taskIndex]);
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
