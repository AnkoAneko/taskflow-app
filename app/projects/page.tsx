"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import {
  ProjectList,
  CreateProjectDialog,
} from "@/components/projects/project-list";
import { getProjectsWithRelations } from "@/lib/mock-data";

export default function ProjectsPage() {
  const [projects, setProjects] = useState(getProjectsWithRelations());
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleCreateProject = (data: {
    name: string;
    key: string;
    description: string;
  }) => {
    const newProject = {
      id: `proj-${Date.now()}`,
      name: data.name,
      key: data.key,
      description: data.description,
      startDate: new Date(),
      endDate: null,
      isArchived: false,
      ownerId: "user-1",
      createdAt: new Date(),
      updatedAt: new Date(),
      owner: {
        id: "user-1",
        email: "admin@taskflow.com",
        firstName: "Alex",
        lastName: "Johnson",
        avatar: null,
        role: "ADMIN" as const,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      members: [],
      boards: [],
      _count: { tasks: 0, members: 1 },
    };

    setProjects([newProject, ...projects]);
  };

  return (
    <AppShell title="Projects">
      <ProjectList
        projects={projects}
        onCreateProject={() => setIsCreateDialogOpen(true)}
      />
      <CreateProjectDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSubmit={handleCreateProject}
      />
    </AppShell>
  );
}
