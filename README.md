# TaskFlow - Task Management System

A full-featured task management application built with Next.js 14, Prisma, and Tailwind CSS. This application provides project management capabilities with Kanban boards, task tracking, team collaboration, and comprehensive reporting.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14+** | React framework with App Router |
| **TypeScript** | Type-safe JavaScript |
| **Tailwind CSS** | Utility-first CSS framework |
| **Prisma ORM** | Database ORM for PostgreSQL |
| **Radix UI** | Accessible UI primitives (via shadcn/ui) |
| **Lucide React** | Icon library |
| **@dnd-kit** | Drag and drop functionality |
| **date-fns** | Date manipulation |
| **bcryptjs** | Password hashing |

## Project Structure

```
├── app/
│   ├── api/                    # REST API routes
│   │   ├── boards/             # Board CRUD operations
│   │   ├── projects/           # Project CRUD operations
│   │   ├── tasks/              # Task CRUD + comments
│   │   └── users/              # User management
│   ├── dashboard/              # Dashboard with metrics
│   ├── projects/               # Project list and detail views
│   │   └── [id]/               # Individual project with Kanban
│   ├── settings/               # User settings
│   ├── tasks/                  # My Tasks view
│   ├── team/                   # Team management
│   ├── globals.css             # Global styles with CSS variables
│   ├── layout.tsx              # Root layout with fonts
│   └── page.tsx                # Redirects to dashboard
├── components/
│   ├── board/                  # Kanban board components
│   │   └── kanban-board.tsx    # Drag-and-drop board
│   ├── dashboard/              # Dashboard widgets
│   │   └── metrics.tsx         # Charts and statistics
│   ├── projects/               # Project components
│   │   └── project-list.tsx    # Project cards and dialogs
│   ├── tasks/                  # Task components
│   │   └── task-detail-dialog.tsx  # Task detail with tabs
│   ├── ui/                     # shadcn/ui components
│   └── app-shell.tsx           # Main layout with sidebar
├── lib/
│   ├── mock-data.ts            # Sample data for development
│   ├── prisma.ts               # Prisma client singleton
│   ├── types.ts                # TypeScript interfaces
│   └── utils.ts                # Utility functions
└── prisma/
    └── schema.prisma           # Database schema
```

## Data Models

### Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│    User     │       │   Project   │       │    Board    │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id          │◄──┐   │ id          │◄──────│ id          │
│ email       │   │   │ name        │       │ name        │
│ name        │   │   │ description │       │ projectId   │
│ role        │   │   │ status      │       │ isDefault   │
│ avatar      │   └───│ ownerId     │       └──────┬──────┘
│ password    │       │ startDate   │              │
└─────────────┘       │ endDate     │              │
                      └─────────────┘              │
                                                   │
┌─────────────┐       ┌─────────────┐       ┌──────▼──────┐
│   Comment   │       │    Task     │◄──────│   Column    │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id          │       │ id          │       │ id          │
│ content     │       │ title       │       │ name        │
│ taskId      │───────│ description │       │ boardId     │
│ authorId    │       │ status      │       │ order       │
│ createdAt   │       │ priority    │       │ color       │
└─────────────┘       │ columnId    │       └─────────────┘
                      │ assigneeId  │
┌─────────────┐       │ dueDate     │       ┌─────────────┐
│ Attachment  │       │ estimatedHrs│       │ProjectMember│
├─────────────┤       │ order       │       ├─────────────┤
│ id          │       │ parentId    │       │ id          │
│ filename    │───────│ projectId   │       │ projectId   │
│ url         │       └─────────────┘       │ userId      │
│ size        │                             │ role        │
│ taskId      │                             │ joinedAt    │
└─────────────┘                             └─────────────┘
```

### User Roles

| Role | Permissions |
|------|-------------|
| **Admin** | Full access to all features, user management, system settings |
| **Manager** | Create/manage projects, assign tasks, view reports |
| **Developer** | View assigned tasks, update task status, add comments |

### Task Status Flow

```
TODO → IN_PROGRESS → IN_REVIEW → DONE
         ↓
       BLOCKED
```

### Task Priority Levels

- **Critical** - Urgent issues requiring immediate attention
- **High** - Important tasks with near-term deadlines
- **Medium** - Standard priority tasks
- **Low** - Tasks that can be addressed when time permits

## Features

### Dashboard
- **Metric Cards**: Total projects, active tasks, team members, completion rate
- **Task Distribution Chart**: Visual breakdown by status
- **Recent Activity Feed**: Latest task updates and comments
- **Upcoming Deadlines**: Tasks due soon with countdown

### Projects
- **Project Cards**: Visual overview with progress indicators
- **Create/Edit Projects**: Form dialogs with validation
- **Project Status**: Planning, Active, On Hold, Completed, Archived
- **Team Assignment**: Add members with specific roles

### Kanban Board
- **Drag and Drop**: Move tasks between columns
- **Multiple Views**: Kanban board or list view
- **Column Management**: Customizable columns per board
- **Quick Actions**: Edit, delete, change priority inline

### Task Management
- **Task Details**: Comprehensive task dialog with tabs
- **Subtasks**: Break down tasks into smaller items
- **Comments**: Discussion thread per task
- **Attachments**: File uploads with preview
- **Time Tracking**: Estimated vs actual hours

### Team
- **Member Directory**: View all team members
- **Role Management**: Assign roles per project
- **Invite System**: Add new team members
- **Activity Tracking**: See member contributions

### Settings
- **Profile**: Update name, email, avatar
- **Notifications**: Configure email and in-app alerts
- **Security**: Change password, 2FA settings
- **Appearance**: Theme preferences (light/dark)

## API Reference

### Projects

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | List all projects |
| POST | `/api/projects` | Create a new project |
| GET | `/api/projects/[id]` | Get project details |
| PUT | `/api/projects/[id]` | Update a project |
| DELETE | `/api/projects/[id]` | Delete a project |

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List tasks (with filters) |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/[id]` | Get task details |
| PUT | `/api/tasks/[id]` | Update a task |
| PATCH | `/api/tasks/[id]` | Partial update (status, column) |
| DELETE | `/api/tasks/[id]` | Delete a task |

#### Query Parameters for GET /api/tasks

| Parameter | Type | Description |
|-----------|------|-------------|
| `projectId` | string | Filter by project |
| `status` | string | Filter by status |
| `priority` | string | Filter by priority |
| `assigneeId` | string | Filter by assignee |
| `columnId` | string | Filter by column |

### Comments

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks/[id]/comments` | List task comments |
| POST | `/api/tasks/[id]/comments` | Add a comment |
| DELETE | `/api/tasks/[id]/comments/[commentId]` | Delete comment |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| POST | `/api/users` | Create a user |
| GET | `/api/users/[id]` | Get user details |
| PUT | `/api/users/[id]` | Update user |

### Boards

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/boards` | List boards |
| POST | `/api/boards` | Create a board |
| GET | `/api/boards/[id]` | Get board with columns |

## Setup Instructions

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- PostgreSQL database

### 1. Clone and Install

```bash
git clone <repository-url>
cd taskflow
pnpm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/taskflow?schema=public"

# Optional: Authentication secret (for future auth implementation)
AUTH_SECRET="your-secret-key"
```

### 3. Database Setup

```bash
# Generate Prisma client
pnpm db:generate

# Run migrations
pnpm db:migrate

# Seed the database with sample data
pnpm db:seed
```

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
pnpm build
pnpm start
```

## Database Commands

```bash
# Generate Prisma client
pnpm db:generate

# Run database migrations
pnpm db:migrate

# Push schema changes without migration (dev only)
pnpm db:push

# Seed the database
pnpm db:seed

# Open Prisma Studio (database GUI)
pnpm db:studio

# Reset database (drops all data!)
pnpm db:reset
```

## Seed Data

The database seed script (`prisma/seed.ts`) creates comprehensive sample data:

### Users Created

| Email | Role | Password |
|-------|------|----------|
| admin@taskflow.com | Admin | password123 |
| manager@taskflow.com | Manager | password123 |
| dev1@taskflow.com | Developer | password123 |
| dev2@taskflow.com | Developer | password123 |
| dev3@taskflow.com | Developer | password123 |

### Data Summary

- **5 Users**: 1 Admin, 1 Manager, 3 Developers
- **4 Projects**: E-Commerce Platform, Mobile Banking App, Analytics Dashboard, API Gateway
- **3 Boards**: With 5 columns each (Backlog, To Do, In Progress, In Review/Testing, Done)
- **15 Tasks**: 11 main tasks + 4 subtasks with various statuses and priorities
- **10 Comments**: Sample discussions on tasks
- **7 Attachments**: Sample file attachments (wireframes, specs, diagrams)
- **11 Project Memberships**: Team assignments across projects

To re-seed the database (clears all existing data):

```bash
pnpm db:seed
```

## Mock Data (for UI development)

The application includes comprehensive mock data in `lib/mock-data.ts` for development:

- **3 Users**: Admin, Manager, Developer
- **2 Projects**: E-commerce Platform, Mobile App Redesign
- **2 Boards**: Main Development, Sprint Board
- **8 Columns**: Various workflow stages
- **12 Tasks**: Distributed across columns
- **8 Comments**: Sample discussions
- **4 Attachments**: Sample files

To use real data, replace the mock data imports with Prisma queries in the page components.

## Customization

### Theming

Edit `app/globals.css` to customize the color scheme:

```css
@theme inline {
  --color-primary: /* your primary color */;
  --color-secondary: /* your secondary color */;
  --color-accent: /* your accent color */;
}
```

### Adding New Task Statuses

1. Update the `TaskStatus` enum in `prisma/schema.prisma`
2. Run `pnpm prisma migrate dev`
3. Update `lib/types.ts` with the new status
4. Add the status to the Kanban board columns

### Adding Custom Fields

1. Add fields to the relevant model in `schema.prisma`
2. Run migrations
3. Update the TypeScript interfaces in `lib/types.ts`
4. Update the form dialogs and display components

## Known Limitations

- **Authentication**: Currently uses mock user data. Implement NextAuth.js or similar for production.
- **File Uploads**: Attachment uploads need a storage backend (e.g., Vercel Blob, S3).
- **Real-time Updates**: Add WebSocket or polling for live collaboration.
- **Email Notifications**: Notification settings are UI-only; implement an email service.

## Future Enhancements

- [ ] User authentication with NextAuth.js
- [ ] Real-time collaboration with WebSockets
- [ ] File upload integration with Vercel Blob
- [ ] Email notifications with Resend
- [ ] Activity logging and audit trail
- [ ] Project templates
- [ ] Time tracking with reports
- [ ] Calendar view for deadlines
- [ ] Mobile responsive improvements
- [ ] Dark mode toggle
- [ ] Export to CSV/PDF
- [ ] Keyboard shortcuts

## License

MIT License - See LICENSE file for details.
