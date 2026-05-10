"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  GripVertical,
  Plus,
  MoreHorizontal,
  Clock,
  MessageSquare,
  Paperclip,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PriorityBadge } from "@/components/dashboard/metrics";
import { Column, TaskWithRelations } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: TaskWithRelations;
  isDragging?: boolean;
  onClick?: () => void;
}

function TaskCard({ task, isDragging, onClick }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group rounded-lg border border-border bg-card p-3 shadow-sm hover:shadow-md transition-all cursor-pointer",
        (isDragging || isSortableDragging) && "opacity-50 shadow-lg"
      )}
      onClick={onClick}
    >
      <div className="flex items-start gap-2">
        <button
          className="mt-0.5 cursor-grab touch-none opacity-0 group-hover:opacity-100 transition-opacity"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4 text-muted-foreground" />
        </button>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-mono text-muted-foreground">
            {task.project?.key}-{task.taskNumber}
          </span>
          <h4 className="text-sm font-medium mt-0.5 line-clamp-2">
            {task.title}
          </h4>
          <div className="flex items-center gap-2 mt-2">
            <PriorityBadge priority={task.priority} />
            {task.dueDate && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                {new Date(task.dueDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            )}
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2 text-muted-foreground">
              {task.comments && task.comments.length > 0 && (
                <span className="flex items-center gap-1 text-xs">
                  <MessageSquare className="h-3 w-3" />
                  {task.comments.length}
                </span>
              )}
              {task.attachments && task.attachments.length > 0 && (
                <span className="flex items-center gap-1 text-xs">
                  <Paperclip className="h-3 w-3" />
                  {task.attachments.length}
                </span>
              )}
            </div>
            {task.assignee && (
              <Avatar className="h-6 w-6">
                <AvatarFallback className="bg-primary text-primary-foreground text-[10px]">
                  {task.assignee.firstName[0]}
                  {task.assignee.lastName[0]}
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface KanbanColumnProps {
  column: Column & { tasks: TaskWithRelations[] };
  onAddTask?: () => void;
  onTaskClick?: (task: TaskWithRelations) => void;
}

function KanbanColumn({ column, onAddTask, onTaskClick }: KanbanColumnProps) {
  return (
    <div className="flex h-full w-80 shrink-0 flex-col rounded-lg bg-muted/50">
      <div className="flex items-center justify-between p-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: column.color || "#6366f1" }}
          />
          <h3 className="font-medium text-sm">{column.name}</h3>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-xs text-muted-foreground">
            {column.tasks.length}
          </span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit column</DropdownMenuItem>
            <DropdownMenuItem>Clear column</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              Delete column
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <ScrollArea className="flex-1 p-2">
        <SortableContext
          items={column.tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {column.tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => onTaskClick?.(task)}
              />
            ))}
          </div>
        </SortableContext>
      </ScrollArea>

      <div className="p-2 border-t border-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground"
          onClick={onAddTask}
        >
          <Plus className="mr-2 h-4 w-4" />
          Add task
        </Button>
      </div>
    </div>
  );
}

interface KanbanBoardProps {
  columns: (Column & { tasks: TaskWithRelations[] })[];
  onColumnsChange?: (
    columns: (Column & { tasks: TaskWithRelations[] })[]
  ) => void;
  onAddTask?: (columnId: string) => void;
  onTaskClick?: (task: TaskWithRelations) => void;
}

export function KanbanBoard({
  columns: initialColumns,
  onColumnsChange,
  onAddTask,
  onTaskClick,
}: KanbanBoardProps) {
  const [columns, setColumns] = useState(initialColumns);
  const [activeTask, setActiveTask] = useState<TaskWithRelations | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const findColumnByTaskId = (taskId: string) => {
    return columns.find((col) => col.tasks.some((task) => task.id === taskId));
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const column = findColumnByTaskId(active.id as string);
    if (column) {
      const task = column.tasks.find((t) => t.id === active.id);
      if (task) setActiveTask(task);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeColumn = findColumnByTaskId(active.id as string);
    const overColumn =
      findColumnByTaskId(over.id as string) ||
      columns.find((col) => col.id === over.id);

    if (!activeColumn || !overColumn || activeColumn.id === overColumn.id)
      return;

    setColumns((prev) => {
      const activeTask = activeColumn.tasks.find((t) => t.id === active.id);
      if (!activeTask) return prev;

      return prev.map((col) => {
        if (col.id === activeColumn.id) {
          return {
            ...col,
            tasks: col.tasks.filter((t) => t.id !== active.id),
          };
        }
        if (col.id === overColumn.id) {
          const overIndex = col.tasks.findIndex((t) => t.id === over.id);
          const newTasks = [...col.tasks];
          if (overIndex >= 0) {
            newTasks.splice(overIndex, 0, activeTask);
          } else {
            newTasks.push(activeTask);
          }
          return { ...col, tasks: newTasks };
        }
        return col;
      });
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const activeColumn = findColumnByTaskId(active.id as string);
    if (!activeColumn) return;

    const activeIndex = activeColumn.tasks.findIndex((t) => t.id === active.id);
    const overIndex = activeColumn.tasks.findIndex((t) => t.id === over.id);

    if (activeIndex !== overIndex) {
      setColumns((prev) => {
        return prev.map((col) => {
          if (col.id === activeColumn.id) {
            return {
              ...col,
              tasks: arrayMove(col.tasks, activeIndex, overIndex),
            };
          }
          return col;
        });
      });
    }

    onColumnsChange?.(columns);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-full gap-4 overflow-x-auto pb-4">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            onAddTask={() => onAddTask?.(column.id)}
            onTaskClick={onTaskClick}
          />
        ))}
        <div className="flex h-full w-80 shrink-0 items-center justify-center rounded-lg border-2 border-dashed border-border">
          <Button variant="ghost" className="text-muted-foreground">
            <Plus className="mr-2 h-4 w-4" />
            Add column
          </Button>
        </div>
      </div>
      <DragOverlay>
        {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
      </DragOverlay>
    </DndContext>
  );
}
