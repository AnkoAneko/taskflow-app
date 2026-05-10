import { NextRequest, NextResponse } from "next/server";
import { getProjectById, mockProjects } from "@/lib/mock-data";

// GET /api/projects/[id] - Get a single project
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return NextResponse.json(
      { error: "Project not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(project);
}

// PUT /api/projects/[id] - Update a project
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const projectIndex = mockProjects.findIndex((p) => p.id === id);

    if (projectIndex === -1) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    const updatedProject = {
      ...mockProjects[projectIndex],
      ...body,
      updatedAt: new Date(),
    };

    mockProjects[projectIndex] = updatedProject;

    return NextResponse.json(updatedProject);
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

// DELETE /api/projects/[id] - Delete a project
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const projectIndex = mockProjects.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    return NextResponse.json(
      { error: "Project not found" },
      { status: 404 }
    );
  }

  mockProjects.splice(projectIndex, 1);

  return NextResponse.json({ message: "Project deleted successfully" });
}
