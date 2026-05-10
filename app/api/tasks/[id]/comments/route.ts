import { NextRequest, NextResponse } from "next/server";
import { mockComments, mockTasks, mockUsers, currentUser } from "@/lib/mock-data";
import { Comment } from "@/lib/types";

// GET /api/tasks/[id]/comments - Get all comments for a task
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  // Check if task exists
  const task = mockTasks.find((t) => t.id === id);
  if (!task) {
    return NextResponse.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  const comments = mockComments
    .filter((c) => c.taskId === id)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  return NextResponse.json(comments);
}

// POST /api/tasks/[id]/comments - Add a comment to a task
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { content, authorId } = body;

    if (!content) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    // Check if task exists
    const task = mockTasks.find((t) => t.id === id);
    if (!task) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    const author = mockUsers.find((u) => u.id === (authorId || currentUser.id));
    if (!author) {
      return NextResponse.json(
        { error: "Author not found" },
        { status: 404 }
      );
    }

    const newComment = {
      id: `comment-${Date.now()}`,
      content,
      taskId: id,
      authorId: author.id,
      author,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockComments.push(newComment);

    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
