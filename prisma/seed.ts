import { PrismaClient, UserRole, TaskStatus, TaskPriority } from '../src/generated/prisma'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
})

async function main() {
  console.log('🌱 Starting database seed...')

  // Clean existing data
  await prisma.attachment.deleteMany()
  await prisma.comment.deleteMany()
  await prisma.task.deleteMany()
  await prisma.column.deleteMany()
  await prisma.board.deleteMany()
  await prisma.projectMember.deleteMany()
  await prisma.project.deleteMany()
  await prisma.user.deleteMany()

  console.log('🧹 Cleaned existing data')

  // Create Users
  const hashedPassword = await bcrypt.hash('password123', 10)

  const admin = await prisma.user.create({
    data: {
      email: 'admin@taskflow.com',
      password: hashedPassword,
      name: 'Alex Johnson',
      role: UserRole.ADMIN,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    },
  })

  const manager = await prisma.user.create({
    data: {
      email: 'manager@taskflow.com',
      password: hashedPassword,
      name: 'Sarah Williams',
      role: UserRole.MANAGER,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    },
  })

  const developer1 = await prisma.user.create({
    data: {
      email: 'dev1@taskflow.com',
      password: hashedPassword,
      name: 'Mike Chen',
      role: UserRole.DEVELOPER,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mike',
    },
  })

  const developer2 = await prisma.user.create({
    data: {
      email: 'dev2@taskflow.com',
      password: hashedPassword,
      name: 'Emily Davis',
      role: UserRole.DEVELOPER,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    },
  })

  const developer3 = await prisma.user.create({
    data: {
      email: 'dev3@taskflow.com',
      password: hashedPassword,
      name: 'James Wilson',
      role: UserRole.DEVELOPER,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    },
  })

  console.log('👥 Created 5 users')

  // Create Projects
  const project1 = await prisma.project.create({
    data: {
      name: 'E-Commerce Platform',
      description: 'Building a modern e-commerce platform with React and Node.js. Features include product catalog, shopping cart, checkout, and order management.',
      ownerId: manager.id,
      status: 'active',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-06-30'),
    },
  })

  const project2 = await prisma.project.create({
    data: {
      name: 'Mobile Banking App',
      description: 'Secure mobile banking application with biometric authentication, account management, and real-time transaction notifications.',
      ownerId: manager.id,
      status: 'active',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-08-15'),
    },
  })

  const project3 = await prisma.project.create({
    data: {
      name: 'Analytics Dashboard',
      description: 'Real-time analytics dashboard for monitoring business KPIs, user engagement, and revenue metrics with interactive visualizations.',
      ownerId: admin.id,
      status: 'active',
      startDate: new Date('2024-03-01'),
      endDate: new Date('2024-05-31'),
    },
  })

  const project4 = await prisma.project.create({
    data: {
      name: 'API Gateway',
      description: 'Centralized API gateway for microservices architecture with rate limiting, authentication, and request routing.',
      ownerId: admin.id,
      status: 'on_hold',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-04-30'),
    },
  })

  console.log('📁 Created 4 projects')

  // Create Project Members
  await prisma.projectMember.createMany({
    data: [
      { projectId: project1.id, userId: manager.id, role: 'owner' },
      { projectId: project1.id, userId: developer1.id, role: 'member' },
      { projectId: project1.id, userId: developer2.id, role: 'member' },
      { projectId: project2.id, userId: manager.id, role: 'owner' },
      { projectId: project2.id, userId: developer2.id, role: 'member' },
      { projectId: project2.id, userId: developer3.id, role: 'member' },
      { projectId: project3.id, userId: admin.id, role: 'owner' },
      { projectId: project3.id, userId: developer1.id, role: 'member' },
      { projectId: project3.id, userId: developer3.id, role: 'member' },
      { projectId: project4.id, userId: admin.id, role: 'owner' },
      { projectId: project4.id, userId: developer1.id, role: 'member' },
    ],
  })

  console.log('👥 Created project memberships')

  // Create Boards for each project
  const board1 = await prisma.board.create({
    data: {
      name: 'Development Board',
      projectId: project1.id,
    },
  })

  const board2 = await prisma.board.create({
    data: {
      name: 'Sprint Board',
      projectId: project2.id,
    },
  })

  const board3 = await prisma.board.create({
    data: {
      name: 'Analytics Board',
      projectId: project3.id,
    },
  })

  console.log('📋 Created 3 boards')

  // Create Columns for boards
  const columns1 = await Promise.all([
    prisma.column.create({ data: { name: 'Backlog', order: 0, boardId: board1.id } }),
    prisma.column.create({ data: { name: 'To Do', order: 1, boardId: board1.id } }),
    prisma.column.create({ data: { name: 'In Progress', order: 2, boardId: board1.id } }),
    prisma.column.create({ data: { name: 'In Review', order: 3, boardId: board1.id } }),
    prisma.column.create({ data: { name: 'Done', order: 4, boardId: board1.id } }),
  ])

  const columns2 = await Promise.all([
    prisma.column.create({ data: { name: 'Backlog', order: 0, boardId: board2.id } }),
    prisma.column.create({ data: { name: 'To Do', order: 1, boardId: board2.id } }),
    prisma.column.create({ data: { name: 'In Progress', order: 2, boardId: board2.id } }),
    prisma.column.create({ data: { name: 'Testing', order: 3, boardId: board2.id } }),
    prisma.column.create({ data: { name: 'Done', order: 4, boardId: board2.id } }),
  ])

  const columns3 = await Promise.all([
    prisma.column.create({ data: { name: 'To Do', order: 0, boardId: board3.id } }),
    prisma.column.create({ data: { name: 'In Progress', order: 1, boardId: board3.id } }),
    prisma.column.create({ data: { name: 'Done', order: 2, boardId: board3.id } }),
  ])

  console.log('📊 Created columns for all boards')

  // Create Tasks for Project 1 (E-Commerce Platform)
  const task1 = await prisma.task.create({
    data: {
      title: 'Design product catalog UI',
      description: 'Create wireframes and high-fidelity mockups for the product catalog page including filters, sorting, and grid/list views.',
      status: TaskStatus.DONE,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2024-02-15'),
      projectId: project1.id,
      columnId: columns1[4].id,
      assigneeId: developer2.id,
      creatorId: manager.id,
      order: 0,
      tags: ['design', 'ui', 'catalog'],
    },
  })

  const task2 = await prisma.task.create({
    data: {
      title: 'Implement shopping cart functionality',
      description: 'Build shopping cart with add/remove items, quantity updates, price calculations, and persistent storage.',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2024-03-01'),
      projectId: project1.id,
      columnId: columns1[2].id,
      assigneeId: developer1.id,
      creatorId: manager.id,
      order: 0,
      tags: ['frontend', 'cart', 'feature'],
    },
  })

  const task3 = await prisma.task.create({
    data: {
      title: 'Set up payment gateway integration',
      description: 'Integrate Stripe payment gateway for processing credit card payments. Include error handling and webhook setup.',
      status: TaskStatus.TODO,
      priority: TaskPriority.CRITICAL,
      dueDate: new Date('2024-03-15'),
      projectId: project1.id,
      columnId: columns1[1].id,
      assigneeId: developer1.id,
      creatorId: manager.id,
      order: 0,
      tags: ['backend', 'payments', 'integration'],
    },
  })

  const task4 = await prisma.task.create({
    data: {
      title: 'Build order management system',
      description: 'Create admin interface for viewing, updating, and managing customer orders with status tracking.',
      status: TaskStatus.BACKLOG,
      priority: TaskPriority.MEDIUM,
      dueDate: new Date('2024-04-01'),
      projectId: project1.id,
      columnId: columns1[0].id,
      assigneeId: null,
      creatorId: manager.id,
      order: 0,
      tags: ['admin', 'orders', 'backend'],
    },
  })

  const task5 = await prisma.task.create({
    data: {
      title: 'Implement user authentication',
      description: 'Set up user registration, login, password reset, and session management with JWT tokens.',
      status: TaskStatus.IN_REVIEW,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2024-02-20'),
      projectId: project1.id,
      columnId: columns1[3].id,
      assigneeId: developer2.id,
      creatorId: manager.id,
      order: 0,
      tags: ['auth', 'security', 'backend'],
    },
  })

  // Create Tasks for Project 2 (Mobile Banking App)
  const task6 = await prisma.task.create({
    data: {
      title: 'Implement biometric authentication',
      description: 'Add fingerprint and face recognition support for iOS and Android devices.',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.CRITICAL,
      dueDate: new Date('2024-03-10'),
      projectId: project2.id,
      columnId: columns2[2].id,
      assigneeId: developer3.id,
      creatorId: manager.id,
      order: 0,
      tags: ['security', 'mobile', 'auth'],
    },
  })

  const task7 = await prisma.task.create({
    data: {
      title: 'Design account dashboard',
      description: 'Create intuitive dashboard showing account balances, recent transactions, and quick actions.',
      status: TaskStatus.DONE,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2024-02-28'),
      projectId: project2.id,
      columnId: columns2[4].id,
      assigneeId: developer2.id,
      creatorId: manager.id,
      order: 0,
      tags: ['design', 'ui', 'dashboard'],
    },
  })

  const task8 = await prisma.task.create({
    data: {
      title: 'Build transaction notification system',
      description: 'Implement real-time push notifications for transactions, security alerts, and account updates.',
      status: TaskStatus.TODO,
      priority: TaskPriority.MEDIUM,
      dueDate: new Date('2024-04-05'),
      projectId: project2.id,
      columnId: columns2[1].id,
      assigneeId: developer3.id,
      creatorId: manager.id,
      order: 0,
      tags: ['notifications', 'realtime', 'mobile'],
    },
  })

  // Create Tasks for Project 3 (Analytics Dashboard)
  const task9 = await prisma.task.create({
    data: {
      title: 'Create real-time chart components',
      description: 'Build reusable chart components using D3.js or Chart.js for line, bar, pie, and area charts.',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2024-03-20'),
      projectId: project3.id,
      columnId: columns3[1].id,
      assigneeId: developer1.id,
      creatorId: admin.id,
      order: 0,
      tags: ['charts', 'visualization', 'frontend'],
    },
  })

  const task10 = await prisma.task.create({
    data: {
      title: 'Set up data aggregation pipeline',
      description: 'Create backend services for aggregating and processing analytics data from multiple sources.',
      status: TaskStatus.TODO,
      priority: TaskPriority.HIGH,
      dueDate: new Date('2024-03-25'),
      projectId: project3.id,
      columnId: columns3[0].id,
      assigneeId: developer3.id,
      creatorId: admin.id,
      order: 0,
      tags: ['backend', 'data', 'pipeline'],
    },
  })

  const task11 = await prisma.task.create({
    data: {
      title: 'Implement export functionality',
      description: 'Add ability to export dashboard data and charts to PDF, CSV, and Excel formats.',
      status: TaskStatus.BACKLOG,
      priority: TaskPriority.LOW,
      dueDate: new Date('2024-05-01'),
      projectId: project3.id,
      columnId: columns3[0].id,
      assigneeId: null,
      creatorId: admin.id,
      order: 1,
      tags: ['export', 'feature', 'reports'],
    },
  })

  console.log('✅ Created 11 tasks')

  // Create Comments
  await prisma.comment.createMany({
    data: [
      {
        content: 'Great progress on the mockups! The filter design looks clean. Can we also add a price range slider?',
        taskId: task1.id,
        authorId: manager.id,
      },
      {
        content: 'Added the price range slider in the latest revision. Please review when you have a chance.',
        taskId: task1.id,
        authorId: developer2.id,
      },
      {
        content: 'I\'ve completed the add to cart functionality. Working on the quantity update feature now.',
        taskId: task2.id,
        authorId: developer1.id,
      },
      {
        content: 'Make sure to handle edge cases like out of stock items and maximum quantity limits.',
        taskId: task2.id,
        authorId: manager.id,
      },
      {
        content: 'Good point! I\'ll add validation for those scenarios.',
        taskId: task2.id,
        authorId: developer1.id,
      },
      {
        content: 'We should use Stripe\'s new Payment Intents API for better error handling.',
        taskId: task3.id,
        authorId: developer1.id,
      },
      {
        content: 'The biometric implementation is working well on iOS. Starting Android testing now.',
        taskId: task6.id,
        authorId: developer3.id,
      },
      {
        content: 'Make sure to test on devices without biometric hardware and provide fallback options.',
        taskId: task6.id,
        authorId: manager.id,
      },
      {
        content: 'Should we use Recharts or D3.js for the charts? Recharts might be simpler for our use case.',
        taskId: task9.id,
        authorId: developer1.id,
      },
      {
        content: 'Let\'s go with Recharts for standard charts and D3.js only if we need custom visualizations.',
        taskId: task9.id,
        authorId: admin.id,
      },
    ],
  })

  console.log('💬 Created 10 comments')

  // Create Attachments
  await prisma.attachment.createMany({
    data: [
      {
        name: 'product-catalog-wireframe.pdf',
        url: '/attachments/product-catalog-wireframe.pdf',
        type: 'application/pdf',
        size: 2457600,
        taskId: task1.id,
        uploaderId: developer2.id,
      },
      {
        name: 'catalog-mockup-v2.fig',
        url: '/attachments/catalog-mockup-v2.fig',
        type: 'application/figma',
        size: 5242880,
        taskId: task1.id,
        uploaderId: developer2.id,
      },
      {
        name: 'cart-flow-diagram.png',
        url: '/attachments/cart-flow-diagram.png',
        type: 'image/png',
        size: 524288,
        taskId: task2.id,
        uploaderId: developer1.id,
      },
      {
        name: 'stripe-integration-guide.pdf',
        url: '/attachments/stripe-integration-guide.pdf',
        type: 'application/pdf',
        size: 1048576,
        taskId: task3.id,
        uploaderId: manager.id,
      },
      {
        name: 'biometric-test-results.xlsx',
        url: '/attachments/biometric-test-results.xlsx',
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        size: 102400,
        taskId: task6.id,
        uploaderId: developer3.id,
      },
      {
        name: 'dashboard-design-spec.pdf',
        url: '/attachments/dashboard-design-spec.pdf',
        type: 'application/pdf',
        size: 3145728,
        taskId: task7.id,
        uploaderId: developer2.id,
      },
      {
        name: 'chart-examples.png',
        url: '/attachments/chart-examples.png',
        type: 'image/png',
        size: 819200,
        taskId: task9.id,
        uploaderId: developer1.id,
      },
    ],
  })

  console.log('📎 Created 7 attachments')

  // Create some subtasks
  await prisma.task.createMany({
    data: [
      {
        title: 'Create cart context provider',
        description: 'Set up React context for cart state management',
        status: TaskStatus.DONE,
        priority: TaskPriority.MEDIUM,
        projectId: project1.id,
        columnId: columns1[4].id,
        assigneeId: developer1.id,
        creatorId: developer1.id,
        parentTaskId: task2.id,
        order: 0,
        tags: ['subtask'],
      },
      {
        title: 'Implement add to cart action',
        description: 'Create function to add items to cart with quantity',
        status: TaskStatus.DONE,
        priority: TaskPriority.MEDIUM,
        projectId: project1.id,
        columnId: columns1[4].id,
        assigneeId: developer1.id,
        creatorId: developer1.id,
        parentTaskId: task2.id,
        order: 1,
        tags: ['subtask'],
      },
      {
        title: 'Build cart sidebar component',
        description: 'Create sliding cart sidebar with item list',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MEDIUM,
        projectId: project1.id,
        columnId: columns1[2].id,
        assigneeId: developer1.id,
        creatorId: developer1.id,
        parentTaskId: task2.id,
        order: 2,
        tags: ['subtask'],
      },
      {
        title: 'Add quantity controls',
        description: 'Implement +/- buttons and input field for quantity',
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
        projectId: project1.id,
        columnId: columns1[1].id,
        assigneeId: developer1.id,
        creatorId: developer1.id,
        parentTaskId: task2.id,
        order: 3,
        tags: ['subtask'],
      },
    ],
  })

  console.log('📝 Created 4 subtasks')

  console.log('')
  console.log('✨ Database seeding completed successfully!')
  console.log('')
  console.log('📊 Summary:')
  console.log('   - 5 Users (1 Admin, 1 Manager, 3 Developers)')
  console.log('   - 4 Projects')
  console.log('   - 3 Boards with Columns')
  console.log('   - 11 Tasks + 4 Subtasks')
  console.log('   - 10 Comments')
  console.log('   - 7 Attachments')
  console.log('')
  console.log('🔐 Default credentials for all users:')
  console.log('   Password: password123')
  console.log('')
  console.log('📧 User emails:')
  console.log('   - admin@taskflow.com (Admin)')
  console.log('   - manager@taskflow.com (Manager)')
  console.log('   - dev1@taskflow.com (Developer)')
  console.log('   - dev2@taskflow.com (Developer)')
  console.log('   - dev3@taskflow.com (Developer)')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error('❌ Seeding error:', e)
    await prisma.$disconnect()
    process.exit(1)
  })
