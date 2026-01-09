# YouTube Link Manager

A modern, secure Personal YouTube Link Manager built with **Nuxt 3**, **TypeScript**, **PostgreSQL**, and **Prisma ORM**.

## ✨ Features

- 🔐 **Secure Authentication** with bcrypt password hashing and HttpOnly cookies
- 📁 **Category Management** - Organize YouTube channels into custom categories
- 🔗 **Link Management** - Store channel names, URLs, descriptions, and thumbnails
- 🎨 **Modern Dark UI** - Premium design with glassmorphism and gradient accents
- 🔒 **User Isolation** - Users can only see and manage their own data
- ⚡ **Real-time Updates** - Instant UI updates on CRUD operations

## 🛠️ Tech Stack

### Backend

- **Nuxt 3** (Server Routes with Nitro)
- **Prisma ORM** (PostgreSQL)
- **bcrypt** (Password hashing)
- **HttpOnly Cookies** (Session management)

### Frontend

- **Vue 3** (Composition API)
- **Nuxt UI** (Component library)
- **Tailwind CSS** (Styling)
- **TypeScript** (Type safety)

## 📋 Prerequisites

- **Node.js** 18+ and pnpm
- **PostgreSQL** database

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/link_manager?schema=public"

# Session Secret (generate a random string)
SESSION_SECRET="your-super-secret-key-change-this-in-production"
```

### 3. Initialize Database

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma db push

# (Optional) Open Prisma Studio to view data
npx prisma studio
```

### 4. Run Development Server

```bash
pnpm dev
```

Visit `http://localhost:3000`

## 📁 Project Structure

```
Link_Manager/
├── app/
│   ├── components/
│   │   └── LinkCard.vue          # YouTube link card component
│   ├── composables/
│   │   └── useAuth.ts            # Authentication composable
│   ├── layouts/
│   │   └── default.vue           # Main layout with sidebar
│   ├── middleware/
│   │   └── auth.global.ts        # Authentication middleware
│   ├── pages/
│   │   ├── index.vue             # Dashboard page
│   │   ├── login.vue             # Login page
│   │   └── register.vue          # Registration page
│   └── app.vue                   # Root component
├── server/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login.post.ts     # Login endpoint
│   │   │   ├── register.post.ts  # Registration endpoint
│   │   │   ├── logout.post.ts    # Logout endpoint
│   │   │   └── me.get.ts         # Get current user
│   │   ├── categories/
│   │   │   └── [id].delete.ts    # Delete category
│   │   ├── categories.get.ts     # Get all categories
│   │   ├── categories.post.ts    # Create category
│   │   ├── links/
│   │   │   └── [id].delete.ts    # Delete link
│   │   ├── links.get.ts          # Get all links
│   │   └── links.post.ts         # Create link
│   └── utils/
│       ├── prisma.ts             # Prisma client singleton
│       └── auth.ts               # Auth utilities (bcrypt, cookies)
├── prisma/
│   └── schema.prisma             # Database schema
└── nuxt.config.ts                # Nuxt configuration
```

## 🗄️ Database Schema

### User

- `id` - Unique identifier
- `email` - Unique email (login)
- `password` - Hashed password
- `createdAt` - Account creation date

### Category

- `id` - Unique identifier
- `name` - Category name
- `userId` - Owner reference
- `createdAt` - Creation date

### Link

- `id` - Unique identifier
- `title` - Channel name
- `url` - Channel URL
- `description` - Optional description
- `imageUrl` - Optional thumbnail
- `categoryId` - Category reference
- `userId` - Owner reference
- `createdAt` - Creation date

## 🔒 Security Features

✅ **Password Hashing** - bcrypt with 10 salt rounds  
✅ **HttpOnly Cookies** - Session tokens not accessible via JavaScript  
✅ **Secure Cookies** - HTTPS-only in production  
✅ **User Isolation** - Database-level ownership verification  
✅ **CSRF Protection** - SameSite cookie attribute  
✅ **Input Validation** - Server-side validation on all endpoints

## 🎨 UI Features

- **Dark Mode** - Modern dark theme with gradients
- **Glassmorphism** - Frosted glass effects
- **Responsive Grid** - Adapts to all screen sizes
- **Hover Effects** - Smooth transitions and animations
- **Toast Notifications** - User feedback on actions
- **Loading States** - Skeleton loaders and spinners

## 📝 Usage

1. **Register** - Create an account at `/register`
2. **Login** - Sign in at `/login`
3. **Create Categories** - Click "New Category" in the sidebar
4. **Add Links** - Click "Add Link" and fill in channel details
5. **Filter by Category** - Click categories in sidebar to filter
6. **Delete Items** - Hover over items to reveal delete buttons

## 🔧 Development

```bash
# Run dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Generate Prisma Client
npx prisma generate

# Create migration
npx prisma migrate dev --name migration_name

# Open Prisma Studio
npx prisma studio
```

## 📦 Production Deployment

1. Set environment variables on your hosting platform
2. Ensure `SESSION_SECRET` is a strong random string
3. Update `DATABASE_URL` to your production database
4. Run migrations: `npx prisma migrate deploy`
5. Build: `pnpm build`
6. Start: `node .output/server/index.mjs`

## 🤝 Contributing

This is a personal project, but feel free to fork and customize!

## 📄 License

MIT License - Feel free to use this project for learning or personal use.
