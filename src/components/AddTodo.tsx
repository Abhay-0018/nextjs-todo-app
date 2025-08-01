'use client';

import { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { CreateTodoRequest } from '@/types/todo';
import { Card, CardContent } from './ui/Card';
import './AddTodo.css';

interface AddTodoProps {
  onAddTodo: (todo: CreateTodoRequest) => Promise<boolean>;
}

export function AddTodo({ onAddTodo }: AddTodoProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    setIsSubmitting(true);
    
    const success = await onAddTodo({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
    });

    if (success) {
      setTitle('');
      setDescription('');
      setPriority('medium');
      setShowForm(false);
    }
    
    setIsSubmitting(false);
  };

  if (!showForm) {
    return (
      <Card className="add-todo-card">
        <CardContent className="add-todo-content">
          <button
            onClick={() => setShowForm(true)}
            className="add-todo-button"
          >
            <Plus className="h-5 w-5" />
            Add new task
          </button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="add-todo-card add-todo-card-active">
      <CardContent className="add-todo-content">
        <form onSubmit={handleSubmit} className="add-todo-form">
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="add-todo-input"
              disabled={isSubmitting}
              autoFocus
            />
          </div>
          
          <div>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add description (optional)"
              rows={3}
              className="add-todo-textarea"
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="add-todo-label">
              Priority
            </label>
            <div className="priority-buttons">
              {(['low', 'medium', 'high'] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`priority-button priority-button-${p} ${
                    priority === p ? '' : 'priority-button-inactive'
                  }`}
                  disabled={isSubmitting}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="add-todo-actions">
            <button
              type="submit"
              disabled={!title.trim() || isSubmitting}
              className="submit-button"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Add Task
                </>
              )}
            </button>
            
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setTitle('');
                setDescription('');
                setPriority('medium');
              }}
              disabled={isSubmitting}
              className="cancel-button"
            >
              Cancel
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}