import { NextRequest, NextResponse } from 'next/server';
import { todoStore } from '@/lib/todoStore';
import { UpdateTodoRequest, ApiResponse, Todo } from '@/types/todo';

interface RouteParams {
  params: {
    id: string;
  };
}

// GET /api/todos/[id] - Get a specific todo
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const todo = todoStore.getTodoById(params.id);
    
    if (!todo) {
      const response: ApiResponse<never> = {
        success: false,
        error: 'Todo not found'
      };
      
      return NextResponse.json(response, { status: 404 });
    }

    const response: ApiResponse<Todo> = {
      success: true,
      data: todo
    };
    
    return NextResponse.json(response);
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: 'Failed to fetch todo'
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

// PUT /api/todos/[id] - Update a specific todo
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const body: UpdateTodoRequest = await request.json();
    
    // Validation
    if (body.title !== undefined && body.title.trim().length === 0) {
      const response: ApiResponse<never> = {
        success: false,
        error: 'Title cannot be empty'
      };
      
      return NextResponse.json(response, { status: 400 });
    }

    if (body.title && body.title.length > 100) {
      const response: ApiResponse<never> = {
        success: false,
        error: 'Title must be less than 100 characters'
      };
      
      return NextResponse.json(response, { status: 400 });
    }

    const updatedTodo = todoStore.updateTodo(params.id, body);
    
    if (!updatedTodo) {
      const response: ApiResponse<never> = {
        success: false,
        error: 'Todo not found'
      };
      
      return NextResponse.json(response, { status: 404 });
    }

    const response: ApiResponse<Todo> = {
      success: true,
      data: updatedTodo
    };
    
    return NextResponse.json(response);
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: 'Failed to update todo'
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}

// DELETE /api/todos/[id] - Delete a specific todo
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const deleted = todoStore.deleteTodo(params.id);
    
    if (!deleted) {
      const response: ApiResponse<never> = {
        success: false,
        error: 'Todo not found'
      };
      
      return NextResponse.json(response, { status: 404 });
    }

    const response: ApiResponse<{ id: string }> = {
      success: true,
      data: { id: params.id }
    };
    
    return NextResponse.json(response);
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: 'Failed to delete todo'
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}