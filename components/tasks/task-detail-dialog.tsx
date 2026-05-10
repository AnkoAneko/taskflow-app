"use client";

import { useState } from "react";
import {
  X,
  Calendar,
  Clock,
  User,
  MessageSquare,
  Paperclip,
  Send,
  Download,
  Trash2,
  Edit2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { PriorityBadge, StatusBadge } from "@/components/dashboard/metrics";
import {
  TaskWithRelations,
  TaskStatus,
  TaskPriority,
  Comment,
  Attachment,
  User as UserType,
} from "@/lib/types";
import { mockUsers, currentUser } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface TaskDetailDialogProps {
  task: TaskWithRelations | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate?: (task: TaskWithRelations) => void;
}

export function TaskDetailDialog({
  task,
  open,
  onOpenChange,
  onUpdate,
}: TaskDetailDialogProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState<TaskWithRelations | null>(null);
  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState<(Comment & { author: UserType })[]>(
    (task?.comments as (Comment & { author: UserType })[]) || []
  );

  if (!task) return null;

  const handleStartEdit = () => {
    setEditedTask({ ...task });
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (editedTask) {
      onUpdate?.(editedTask);
      setIsEditing(false);
    }
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment & { author: UserType } = {
      id: `comment-${Date.now()}`,
      content: newComment,
      taskId: task.id,
      authorId: currentUser.id,
      author: currentUser,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setComments([...comments, comment]);
    setNewComment("");
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="px-6 py-4 border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm font-mono text-muted-foreground">
                {task.project?.key}-{task.taskNumber}
              </span>
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
            </div>
            <div className="flex items-center gap-2">
              {!isEditing ? (
                <Button variant="ghost" size="sm" onClick={handleStartEdit}>
                  <Edit2 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <Button variant="default" size="sm" onClick={handleSaveEdit}>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Save
                </Button>
              )}
            </div>
          </div>
          {isEditing ? (
            <Input
              value={editedTask?.title || ""}
              onChange={(e) =>
                setEditedTask((prev) =>
                  prev ? { ...prev, title: e.target.value } : null
                )
              }
              className="text-lg font-semibold mt-2"
            />
          ) : (
            <DialogTitle className="text-lg mt-2">{task.title}</DialogTitle>
          )}
        </DialogHeader>

        <div className="flex flex-1 overflow-hidden">
          {/* Main Content */}
          <div className="flex-1 overflow-auto">
            <Tabs defaultValue="details" className="w-full">
              <TabsList className="w-full justify-start rounded-none border-b bg-transparent px-6">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="comments">
                  Comments ({comments.length})
                </TabsTrigger>
                <TabsTrigger value="attachments">
                  Attachments ({task.attachments?.length || 0})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="p-6 space-y-4">
                {/* Description */}
                <div>
                  <Label className="text-muted-foreground">Description</Label>
                  {isEditing ? (
                    <Textarea
                      value={editedTask?.description || ""}
                      onChange={(e) =>
                        setEditedTask((prev) =>
                          prev ? { ...prev, description: e.target.value } : null
                        )
                      }
                      className="mt-2"
                      rows={4}
                      placeholder="Add a description..."
                    />
                  ) : (
                    <p className="mt-2 text-sm">
                      {task.description || (
                        <span className="text-muted-foreground italic">
                          No description
                        </span>
                      )}
                    </p>
                  )}
                </div>

                <Separator />

                {/* Task Info Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Status</Label>
                    {isEditing ? (
                      <Select
                        value={editedTask?.status}
                        onValueChange={(value) =>
                          setEditedTask((prev) =>
                            prev
                              ? { ...prev, status: value as TaskStatus }
                              : null
                          )
                        }
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TODO">To Do</SelectItem>
                          <SelectItem value="IN_PROGRESS">
                            In Progress
                          </SelectItem>
                          <SelectItem value="IN_REVIEW">In Review</SelectItem>
                          <SelectItem value="DONE">Done</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="mt-2">
                        <StatusBadge status={task.status} />
                      </div>
                    )}
                  </div>

                  <div>
                    <Label className="text-muted-foreground">Priority</Label>
                    {isEditing ? (
                      <Select
                        value={editedTask?.priority}
                        onValueChange={(value) =>
                          setEditedTask((prev) =>
                            prev
                              ? { ...prev, priority: value as TaskPriority }
                              : null
                          )
                        }
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="LOW">Low</SelectItem>
                          <SelectItem value="MEDIUM">Medium</SelectItem>
                          <SelectItem value="HIGH">High</SelectItem>
                          <SelectItem value="CRITICAL">Critical</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="mt-2">
                        <PriorityBadge priority={task.priority} />
                      </div>
                    )}
                  </div>

                  <div>
                    <Label className="text-muted-foreground">Assignee</Label>
                    {isEditing ? (
                      <Select
                        value={editedTask?.assigneeId || "unassigned"}
                        onValueChange={(value) =>
                          setEditedTask((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  assigneeId:
                                    value === "unassigned" ? null : value,
                                  assignee:
                                    value === "unassigned"
                                      ? null
                                      : mockUsers.find((u) => u.id === value) ||
                                        null,
                                }
                              : null
                          )
                        }
                      >
                        <SelectTrigger className="mt-2">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="unassigned">Unassigned</SelectItem>
                          {mockUsers.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.firstName} {user.lastName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="mt-2 flex items-center gap-2">
                        {task.assignee ? (
                          <>
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                {task.assignee.firstName[0]}
                                {task.assignee.lastName[0]}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm">
                              {task.assignee.firstName} {task.assignee.lastName}
                            </span>
                          </>
                        ) : (
                          <span className="text-sm text-muted-foreground">
                            Unassigned
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label className="text-muted-foreground">Due Date</Label>
                    {isEditing ? (
                      <Input
                        type="date"
                        className="mt-2"
                        value={
                          editedTask?.dueDate
                            ? format(new Date(editedTask.dueDate), "yyyy-MM-dd")
                            : ""
                        }
                        onChange={(e) =>
                          setEditedTask((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  dueDate: e.target.value
                                    ? new Date(e.target.value)
                                    : null,
                                }
                              : null
                          )
                        }
                      />
                    ) : (
                      <div className="mt-2 flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        {task.dueDate ? (
                          format(new Date(task.dueDate), "MMM d, yyyy")
                        ) : (
                          <span className="text-muted-foreground">
                            No due date
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label className="text-muted-foreground">
                      Estimated Hours
                    </Label>
                    {isEditing ? (
                      <Input
                        type="number"
                        className="mt-2"
                        value={editedTask?.estimatedHours || ""}
                        onChange={(e) =>
                          setEditedTask((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  estimatedHours: e.target.value
                                    ? parseFloat(e.target.value)
                                    : null,
                                }
                              : null
                          )
                        }
                      />
                    ) : (
                      <div className="mt-2 flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {task.estimatedHours ? (
                          `${task.estimatedHours}h`
                        ) : (
                          <span className="text-muted-foreground">
                            Not estimated
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <Label className="text-muted-foreground">Created by</Label>
                    <div className="mt-2 flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="bg-secondary text-xs">
                          {task.creator.firstName[0]}
                          {task.creator.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">
                        {task.creator.firstName} {task.creator.lastName}
                      </span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="comments" className="p-0">
                <ScrollArea className="h-[400px]">
                  <div className="p-6 space-y-4">
                    {comments.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>No comments yet</p>
                        <p className="text-sm">
                          Be the first to add a comment
                        </p>
                      </div>
                    ) : (
                      comments.map((comment) => (
                        <div key={comment.id} className="flex gap-3">
                          <Avatar className="h-8 w-8 shrink-0">
                            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                              {comment.author.firstName[0]}
                              {comment.author.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">
                                {comment.author.firstName}{" "}
                                {comment.author.lastName}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {format(
                                  new Date(comment.createdAt),
                                  "MMM d, h:mm a"
                                )}
                              </span>
                            </div>
                            <p className="text-sm mt-1">{comment.content}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </ScrollArea>
                <div className="border-t border-border p-4">
                  <div className="flex gap-2">
                    <Textarea
                      placeholder="Add a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="min-h-[80px]"
                    />
                  </div>
                  <div className="flex justify-end mt-2">
                    <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                      <Send className="h-4 w-4 mr-2" />
                      Comment
                    </Button>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="attachments" className="p-6">
                {task.attachments && task.attachments.length > 0 ? (
                  <div className="space-y-2">
                    {task.attachments.map((attachment) => (
                      <div
                        key={attachment.id}
                        className="flex items-center justify-between rounded-lg border border-border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                            <Paperclip className="h-5 w-5 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">
                              {attachment.filename}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {formatFileSize(attachment.size)} -{" "}
                              {format(
                                new Date(attachment.createdAt),
                                "MMM d, yyyy"
                              )}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Paperclip className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No attachments</p>
                    <Button variant="outline" className="mt-4">
                      <Paperclip className="h-4 w-4 mr-2" />
                      Add attachment
                    </Button>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
