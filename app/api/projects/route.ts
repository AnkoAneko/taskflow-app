import { NextRequest, NextResponse } from "next/server";
import { getProjectsWithRelations, mockProjects, mockProjectMembers, mockBoards, mockUsers } from "@/lib/mock-data";
import { Project } from "@/lib/types";

// GET /api/projects - List all projects
export async function GET() {
  const projects = getProjectsWithRelations();
  return NextResponse.json(projects);
}

// POST /api/projects - Create a new project
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, key, description, ownerId } = body;

    if (!name || !key) {
      return NextResponse.json(
        { error: "Name and key are required" },
        { status: 400 }
      );
    }

    // Check if key already exists
    const existingProject = mockProjects.find(
      (p) => p.key.toLowerCase() === key.toLowerCase()
    );
    if (existingProject) {
      return NextResponse.json(
        { error: "Project key already exists" },
        { status: 400 }
      );
    }

    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name,
      key: key.toUpperCase(),
      description: description || null,
      startDate: new Date(),
      endDate: null,
      isArchived: false,
      ownerId: ownerId || "user-1",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockProjects.push(newProject);

    // Create default board for the project
    mockBoards.push({
      id: `board-${Date.now()}`,
      name: "Main Board",
      description: "Default project board",
      isDefault: true,
      projectId: newProject.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Add owner as project member
    mockProjectMembers.push({
      id: `pm-${Date.now()}`,
      role: "ADMIN",
      joinedAt: new Date(),
      userId: newProject.ownerId,
      projectId: newProject.id,
      user: mockUsers.find((u) => u.id === newProject.ownerId)!,
    });

    return NextResponse.json(newProject, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
