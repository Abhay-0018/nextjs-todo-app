import { NextRequest, NextResponse } from 'next/server';
import { todoStore } from '@/lib/todoStore';
import { CreateTodoRequest, ApiResponse, Todo } from '@/types/todo';

// GET /api/todos - Get all todos
export async function GET() {
  try {
    const todos = todoStore.getAllTodos();
    const response: ApiResponse<Todo[]> = {
      success: true,
      data: todos
    };
    
    return NextResponse.json(response);
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: 'Failed to fetch todos'
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

// POST /api/todos - Create a new todo
export async function POST(request: NextRequest) {
  try {
    const body: CreateTodoRequest = await request.json();
    
    // Validation
    if (!body.title || body.title.trim().length === 0) {
      const response: ApiResponse<never> = {
        success: false,
        error: 'Title is required'
      };
      
      return NextResponse.json(response, { status: 400 });
    }

    if (body.title.length > 100) {
      const response: ApiResponse<never> = {
        success: false,
        error: 'Title must be less than 100 characters'
      };
      
      return NextResponse.json(response, { status: 400 });
    }

    const newTodo = todoStore.createTodo(body);
    const response: ApiResponse<Todo> = {
      success: true,
      data: newTodo
    };
    
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: 'Failed to create todo'
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}