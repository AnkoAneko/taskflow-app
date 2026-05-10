import { NextRequest, NextResponse } from "next/server";
import { mockUsers } from "@/lib/mock-data";
import { User, UserRole } from "@/lib/types";

// GET /api/users - List all users
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get("role") as UserRole | null;

  let users = [...mockUsers];

  if (role) {
    users = users.filter((u) => u.role === role);
  }

  // Remove sensitive data (password would be here in real app)
  const sanitizedUsers = users.map(({ ...user }) => user);

  return NextResponse.json(sanitizedUsers);
}

// POST /api/users - Create a new user (invite)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, firstName, lastName, role = "DEVELOPER" } = body;

    if (!email || !firstName || !lastName) {
      return NextResponse.json(
        { error: "Email, firstName, and lastName are required" },
        { status: 400 }
      );
    }

    // Check if email already exists
    const existingUser = mockUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 }
      );
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      firstName,
      lastName,
      avatar: null,
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockUsers.push(newUser);

    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
