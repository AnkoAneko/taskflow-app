import { NextRequest, NextResponse } from "next/server";
import { getBoardWithRelations, mockBoards, mockColumns } from "@/lib/mock-data";
import { Board, Column } from "@/lib/types";

// GET /api/boards - List all boards (optionally filter by projectId)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const projectId = searchParams.get("projectId");

  let boards = [...mockBoards];

  if (projectId) {
    boards = boards.filter((b) => b.projectId === projectId);
  }

  // Return boards with their columns
  const boardsWithColumns = boards.map((board) => {
    const boardData = getBoardWithRelations(board.id);
    return boardData || { ...board, columns: [] };
  });

  return NextResponse.json(boardsWithColumns);
}

// POST /api/boards - Create a new board
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, projectId, isDefault = false } = body;

    if (!name || !projectId) {
      return NextResponse.json(
        { error: "Name and projectId are required" },
        { status: 400 }
      );
    }

    const newBoard: Board = {
      id: `board-${Date.now()}`,
      name,
      description: description || null,
      isDefault,
      projectId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockBoards.push(newBoard);

    // Create default columns for the new board
    const defaultColumnNames = ["Backlog", "To Do", "In Progress", "In Review", "Done"];
    const defaultColors = ["#6b7280", "#3b82f6", "#f59e0b", "#8b5cf6", "#22c55e"];

    defaultColumnNames.forEach((colName, index) => {
      const newColumn: Column = {
        id: `col-${Date.now()}-${index}`,
        name: colName,
        order: index,
        color: defaultColors[index],
        boardId: newBoard.id,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockColumns.push(newColumn);
    });

    // Return board with columns
    const boardWithColumns = getBoardWithRelations(newBoard.id);

    return NextResponse.json(boardWithColumns, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
