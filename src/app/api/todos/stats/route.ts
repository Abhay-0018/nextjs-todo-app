import { NextResponse } from 'next/server';
import { todoStore } from '@/lib/todoStore';
import { ApiResponse } from '@/types/todo';

interface StatsData {
  total: number;
  completed: number;
  pending: number;
  highPriority: number;
}

// GET /api/todos/stats - Get todo statistics
export async function GET() {
  try {
    const stats = todoStore.getStats();
    const response: ApiResponse<StatsData> = {
      success: true,
      data: stats
    };
    
    return NextResponse.json(response);
  } catch (error) {
    const response: ApiResponse<never> = {
      success: false,
      error: 'Failed to fetch stats'
    };
    
    return NextResponse.json(response, { status: 500 });
  }
}