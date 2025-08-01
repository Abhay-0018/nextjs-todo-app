'use client';

import { useState, useEffect, useCallback } from 'react';
import { Todo, CreateTodoRequest, UpdateTodoRequest, ApiResponse } from '@/types/todo';

interface TodoStats {
  total: number;
  completed: number;
  pending: number;
  highPriority: number;
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [stats, setStats] = useState<TodoStats>({ total: 0, completed: 0, pending: 0, highPriority: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all todos
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('/api/todos');
      const result: ApiResponse<Todo[]> = await response.json();
      
      if (result.success && result.data) {
        // Parse dates from strings
        const todosWithDates = result.data.map(todo => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          updatedAt: new Date(todo.updatedAt)
        }));
        setTodos(todosWithDates);
      } else {
        throw new Error(result.error || 'Failed to fetch todos');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch stats
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch('/api/todos/stats');
      const result: ApiResponse<TodoStats> = await response.json();
      
      if (result.success && result.data) {
        setStats(result.data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  }, []);

  // Create todo
  const createTodo = useCallback(async (todoData: CreateTodoRequest): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await fetch('/api/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(todoData),
      });
      
      const result: ApiResponse<Todo> = await response.json();
      
      if (result.success && result.data) {
        const newTodo = {
          ...result.data,
          createdAt: new Date(result.data.createdAt),
          updatedAt: new Date(result.data.updatedAt)
        };
        setTodos(prev => [newTodo, ...prev]);
        fetchStats(); // Update stats
        return true;
      } else {
        throw new Error(result.error || 'Failed to create todo');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return false;
    }
  }, [fetchStats]);

  // Update todo
  const updateTodo = useCallback(async (id: string, updates: UpdateTodoRequest): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await fetch(`/api/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });
      
      const result: ApiResponse<Todo> = await response.json();
      
      if (result.success && result.data) {
        const updatedTodo = {
          ...result.data,
          createdAt: new Date(result.data.createdAt),
          updatedAt: new Date(result.data.updatedAt)
        };
        
        setTodos(prev => prev.map(todo => 
          todo.id === id ? updatedTodo : todo
        ));
        fetchStats(); // Update stats
        return true;
      } else {
        throw new Error(result.error || 'Failed to update todo');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return false;
    }
  }, [fetchStats]);

  // Delete todo
  const deleteTodo = useCallback(async (id: string): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await fetch(`/api/todos/${id}`, {
        method: 'DELETE',
      });
      
      const result: ApiResponse<{ id: string }> = await response.json();
      
      if (result.success) {
        setTodos(prev => prev.filter(todo => todo.id !== id));
        fetchStats(); // Update stats
        return true;
      } else {
        throw new Error(result.error || 'Failed to delete todo');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return false;
    }
  }, [fetchStats]);

  // Toggle todo completion
  const toggleTodo = useCallback(async (id: string): Promise<boolean> => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return false;
    
    return updateTodo(id, { completed: !todo.completed });
  }, [todos, updateTodo]);

  // Load todos on mount
  useEffect(() => {
    fetchTodos();
    fetchStats();
  }, [fetchTodos, fetchStats]);

  return {
    todos,
    stats,
    loading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    refetch: fetchTodos,
  };
}