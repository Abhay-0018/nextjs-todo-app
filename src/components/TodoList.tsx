'use client';

import { useState, useMemo } from 'react';
import { Search, Filter, SortAsc, SortDesc } from 'lucide-react';
import { Todo, UpdateTodoRequest } from '@/types/todo';
import { TodoItem } from './TodoItem';
import { Card, CardContent } from './ui/Card';
import './TodoList.css';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, updates: UpdateTodoRequest) => void;
  onDelete: (id: string) => void;
}

type FilterType = 'all' | 'pending' | 'completed';
type SortType = 'created' | 'updated' | 'priority' | 'alphabetical';

export function TodoList({ todos, onToggle, onUpdate, onDelete }: TodoListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('created');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredAndSortedTodos = useMemo(() => {
    let filtered = todos;

    // Apply search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(todo =>
        todo.title.toLowerCase().includes(searchLower) ||
        (todo.description && todo.description.toLowerCase().includes(searchLower))
      );
    }

    // Apply status filter
    switch (filter) {
      case 'pending':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      // 'all' shows everything
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'created':
          comparison = a.createdAt.getTime() - b.createdAt.getTime();
          break;
        case 'updated':
          comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
          break;
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case 'alphabetical':
          comparison = a.title.localeCompare(b.title);
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [todos, searchTerm, filter, sortBy, sortOrder]);

  const toggleSortOrder = () => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
  };

  const getFilterCount = (filterType: FilterType) => {
    switch (filterType) {
      case 'all':
        return todos.length;
      case 'pending':
        return todos.filter(t => !t.completed).length;
      case 'completed':
        return todos.filter(t => t.completed).length;
    }
  };

  return (
    <div className="todo-list-container">
      {/* Search and Filters */}
      <Card className="search-filters-card">
        <CardContent className="search-filters-content">
          <div className="search-filters-form">
            {/* Search */}
            <div className="search-container">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search todos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filters-row">
              {/* Status Filter */}
              <div className="status-filter">
                <Filter className="filter-icon" />
                <div className="filter-buttons">
                  {(['all', 'pending', 'completed'] as const).map((filterType) => (
                    <button
                      key={filterType}
                      onClick={() => setFilter(filterType)}
                      className={`filter-button ${
                        filter === filterType
                          ? 'filter-button-active'
                          : 'filter-button-inactive'
                      }`}
                    >
                      {filterType.charAt(0).toUpperCase() + filterType.slice(1)} ({getFilterCount(filterType)})
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Options */}
              <div className="sort-container">
                <span className="sort-label">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortType)}
                  className="sort-select"
                >
                  <option value="created">Created Date</option>
                  <option value="updated">Last Updated</option>
                  <option value="priority">Priority</option>
                  <option value="alphabetical">Alphabetical</option>
                </select>
                
                <button
                  onClick={toggleSortOrder}
                  className="sort-button"
                  title={`Sort ${sortOrder === 'asc' ? 'Descending' : 'Ascending'}`}
                >
                  {sortOrder === 'asc' ? (
                    <SortAsc className="h-4 w-4" />
                  ) : (
                    <SortDesc className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      {searchTerm && (
        <div className="results-summary">
          Found {filteredAndSortedTodos.length} todo{filteredAndSortedTodos.length !== 1 ? 's' : ''} 
          {searchTerm && ` for "${searchTerm}"`}
        </div>
      )}

      {/* Todo Items */}
      <div className="todo-items-container">
        {filteredAndSortedTodos.length > 0 ? (
          filteredAndSortedTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        ) : (
          <Card>
            <CardContent className="empty-state-card">
              <div className="empty-state-icon">
                <Search className="h-12 w-12 mx-auto mb-3" />
              </div>
              <h3 className="empty-state-title">
                {searchTerm ? 'No todos found' : (
                  filter === 'all' ? 'No todos yet' :
                  filter === 'pending' ? 'No pending todos' :
                  'No completed todos'
                )}
              </h3>
              <p className="empty-state-text">
                {searchTerm ? (
                  <>Try adjusting your search or filters</>
                ) : (
                  filter === 'all' ? 'Create your first todo to get started' :
                  filter === 'pending' ? 'All your todos are completed!' :
                  'Complete some todos to see them here'
                )}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}