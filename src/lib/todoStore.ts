import { Todo, CreateTodoRequest, UpdateTodoRequest } from '@/types/todo';
import { v4 as uuidv4 } from 'uuid';

class TodoStore {
  private todos: Todo[] = [];

  // Initialize with some sample data
  constructor() {
    this.todos = [
      {
        id: uuidv4(),
        title: 'Learn Next.js fundamentals',
        description: 'Master server components, client components, and API routes',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
        priority: 'high'
      },
      {
        id: uuidv4(),
        title: 'Build a todo application',
        description: 'Create a full-stack todo app with modern UI',
        completed: true,
        createdAt: new Date(Date.now() - 86400000), // 1 day ago
        updatedAt: new Date(),
        priority: 'medium'
      }
    ];
  }

  getAllTodos(): Todo[] {
    return [...this.todos].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  createTodo(todoData: CreateTodoRequest): Todo {
    const newTodo: Todo = {
      id: uuidv4(),
      title: todoData.title,
      description: todoData.description,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      priority: todoData.priority || 'medium'
    };

    this.todos.push(newTodo);
    return newTodo;
  }

  updateTodo(id: string, updates: UpdateTodoRequest): Todo | null {
    const todoIndex = this.todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return null;
    }

    const updatedTodo: Todo = {
      ...this.todos[todoIndex],
      ...updates,
      updatedAt: new Date()
    };

    this.todos[todoIndex] = updatedTodo;
    return updatedTodo;
  }

  deleteTodo(id: string): boolean {
    const todoIndex = this.todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      return false;
    }

    this.todos.splice(todoIndex, 1);
    return true;
  }

  getStats() {
    const total = this.todos.length;
    const completed = this.todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    const highPriority = this.todos.filter(todo => todo.priority === 'high' && !todo.completed).length;

    return {
      total,
      completed,
      pending,
      highPriority
    };
  }
}

// Singleton instance
export const todoStore = new TodoStore();