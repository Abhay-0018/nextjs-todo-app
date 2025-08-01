'use client';

import { useState } from 'react';
import { Check, Edit2, Trash2, Clock, AlertTriangle, ChevronDown, ChevronRight } from 'lucide-react';
import { Todo, UpdateTodoRequest } from '@/types/todo';
import { Card, CardContent } from './ui/Card';
import './TodoItem.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: UpdateTodoRequest) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [editPriority, setEditPriority] = useState(todo.priority);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
        priority: editPriority,
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setEditPriority(todo.priority);
    setIsEditing(false);
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 priority-icon-high" />;
      case 'medium':
        return <Clock className="h-4 w-4 priority-icon-medium" />;
      case 'low':
        return <Clock className="h-4 w-4 priority-icon-low" />;
      default:
        return null;
    }
  };

  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'priority-badge priority-badge-high';
      case 'medium':
        return 'priority-badge priority-badge-medium';
      case 'low':
        return 'priority-badge priority-badge-low';
      default:
        return 'priority-badge';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <Card className={`todo-item-card ${todo.completed ? 'completed' : ''}`}>
      <CardContent className="todo-item-content">
        {isEditing ? (
          <div className="todo-item-edit-form">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="todo-item-input"
              autoFocus
            />
            
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Add description"
              rows={3}
              className="todo-item-textarea"
            />

            <div>
              <label className="todo-item-edit-label">
                Priority
              </label>
              <div className="todo-item-edit-priority">
                {(['low', 'medium', 'high'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setEditPriority(p)}
                    className={`priority-button priority-button-${p} ${
                      editPriority === p ? '' : 'priority-button-inactive'
                    }`}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="todo-item-edit-actions">
              <button
                onClick={handleSave}
                className="todo-item-save-button"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="todo-item-cancel-button"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="todo-item-main">
              <button
                onClick={() => onToggle(todo.id)}
                className={`todo-item-checkbox ${todo.completed ? 'completed' : 'pending'}`}
              >
                {todo.completed && <Check className="todo-item-check-icon" />}
              </button>

              <div className="todo-item-content-main">
                <div className="todo-item-header">
                  <h3 className={`todo-item-title ${todo.completed ? 'completed' : 'pending'}`}>
                    {todo.title}
                  </h3>
                  <div className="todo-item-priority">
                    {getPriorityIcon(todo.priority)}
                    <span className={getPriorityBadgeClass(todo.priority)}>
                      {todo.priority}
                    </span>
                  </div>
                </div>

                {todo.description && (
                  <div className="mb-2">
                    <button
                      onClick={() => setIsExpanded(!isExpanded)}
                      className="todo-item-description-toggle"
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                      <span>
                        {isExpanded ? 'Hide' : 'Show'} description
                      </span>
                    </button>
                    
                    {isExpanded && (
                      <p className={`todo-item-description-text ${
                        todo.completed ? 'completed' : ''
                      }`}>
                        {todo.description}
                      </p>
                    )}
                  </div>
                )}

                <div className="todo-item-footer">
                  <div className="todo-item-dates">
                    Created {formatDate(todo.createdAt)}
                    {todo.updatedAt.getTime() !== todo.createdAt.getTime() && (
                      <span> • Updated {formatDate(todo.updatedAt)}</span>
                    )}
                  </div>

                  <div className="todo-item-actions">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="todo-item-action-button todo-item-edit-button"
                      title="Edit todo"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(todo.id)}
                      className="todo-item-action-button todo-item-delete-button"
                      title="Delete todo"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}