# Next.js Todo App 🚀

A modern, professional todo application built with Next.js 14, showcasing fundamental concepts and best practices for full-stack development.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **🔄 Real-time Updates** - Instant feedback with optimistic UI updates
- **🎨 Modern UI/UX** - Clean, intuitive interface with smooth animations
- **🔍 Advanced Filtering** - Search and filter todos by status and priority
- **📊 Statistics Dashboard** - Visual overview of task completion
- **⚡ Performance Optimized** - Efficient re-renders and state management
- **🛡️ Error Handling** - Comprehensive error states with retry mechanisms
- **📝 Rich Todo Management** - Title, description, priority levels, and timestamps

## 🚀 Demo

The application demonstrates:

- ✅ **Server Components** for SEO-optimized rendering
- ✅ **Client Components** for interactive features
- ✅ **API Routes** with full CRUD operations
- ✅ **TypeScript** for type safety throughout
- ✅ **Custom Hooks** for clean state management
- ✅ **Responsive Design** with Tailwind CSS
- ✅ **Loading States** and error handling
- ✅ **Modern React Patterns** (useMemo, useCallback, etc.)

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 18** - Component-based UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **TypeScript** - End-to-end type safety
- **In-memory Store** - Simple data persistence

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd nextjs-todo-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   └── todos/         # Todo CRUD endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── AddTodo.tsx       # Todo creation form
│   ├── TodoItem.tsx      # Individual todo item
│   ├── TodoList.tsx      # Todo list with filtering
│   └── TodoStats.tsx     # Statistics dashboard
├── hooks/                # Custom React hooks
│   └── useTodos.ts       # Todo state management
├── lib/                  # Utility libraries
│   └── todoStore.ts      # In-memory data store
└── types/                # TypeScript definitions
    └── todo.ts           # Todo type definitions
```

## 🎯 Key Concepts Demonstrated

### 1. Next.js App Router
- **Server Components** for static content
- **Client Components** for interactivity
- **API Routes** for backend functionality
- **File-based routing** with dynamic routes

### 2. React Best Practices
- **Custom hooks** for state management
- **useMemo** and **useCallback** for optimization
- **Proper component composition**
- **Error boundaries** and loading states

### 3. TypeScript Integration
- **Strict type checking** throughout the application
- **Interface definitions** for data models
- **Generic types** for API responses
- **Type-safe API routes**

### 4. Modern UI/UX
- **Responsive design** with mobile-first approach
- **Smooth animations** and transitions
- **Loading states** and error handling
- **Accessibility** considerations

## 📚 API Documentation

### Endpoints

#### `GET /api/todos`
Returns all todos sorted by creation date.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Learn Next.js",
      "description": "Master the fundamentals",
      "completed": false,
      "priority": "high",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### `POST /api/todos`
Creates a new todo item.

**Request Body:**
```json
{
  "title": "New Todo",
  "description": "Optional description",
  "priority": "medium"
}
```

#### `PUT /api/todos/[id]`
Updates an existing todo item.

#### `DELETE /api/todos/[id]`
Deletes a todo item.

#### `GET /api/todos/stats`
Returns todo statistics.

## 🎨 Styling Approach

The application uses **Tailwind CSS** with:

- **Utility-first** approach for rapid development
- **Custom color palette** for consistent branding
- **Responsive breakpoints** for mobile-first design
- **Custom animations** for enhanced UX
- **Component-based** styling patterns

## 🔧 Development Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Code linting
npm run lint
```

## 🎯 Performance Optimizations

- **React.memo** for preventing unnecessary re-renders
- **useMemo** for expensive calculations
- **useCallback** for stable function references
- **Optimistic updates** for better perceived performance
- **Proper dependency arrays** in useEffect hooks

## 🚦 Error Handling

The application includes comprehensive error handling:

- **API error responses** with proper status codes
- **Client-side error boundaries** for graceful failures
- **Loading states** during async operations
- **Retry mechanisms** for failed requests
- **User-friendly error messages**

## 📱 Responsive Design

Breakpoints used:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔮 Future Enhancements

Potential features to add:
- [ ] User authentication
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Real-time collaboration
- [ ] Drag-and-drop functionality
- [ ] Due dates and reminders
- [ ] Categories and tags
- [ ] Dark mode toggle
- [ ] PWA capabilities

## 🤝 Contributing

This project serves as a demonstration of Next.js fundamentals. Feel free to:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

Built with ❤️ to demonstrate modern Next.js development practices.

---

**Note**: This application uses in-memory storage. Data will be lost when the server restarts. For production use, integrate with a persistent database.
