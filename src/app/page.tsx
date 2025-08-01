'use client';

import { CheckSquare, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { useTodos } from '@/hooks/useTodos';
import { TodoStats } from '@/components/TodoStats';
import { AddTodo } from '@/components/AddTodo';
import { TodoList } from '@/components/TodoList';
import { Card, CardContent } from '@/components/ui/Card';
import { ThemeToggle } from '@/components/ThemeToggle';
import './page.css';
import '../components/ThemeToggle.css';

export default function HomePage() {
  const {
    todos,
    stats,
    loading,
    error,
    createTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    refetch,
  } = useTodos();

  if (loading) {
    return (
      <div className="home-page">
        <div className="container">
          <div className="loading-container">
            <Card className="loading-card">
              <CardContent className="loading-content">
                <Loader2 className="loading-spinner" />
                <h2 className="loading-title">Loading your todos...</h2>
                <p className="loading-text">Please wait while we fetch your tasks</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <ThemeToggle />
      <div className="home-container">
        {/* Header */}
        <header className="home-header">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="header-icon">
              <CheckSquare className="h-8 w-8 text-white" />
            </div>
            <h1 className="header-title">Todo App</h1>
          </div>
          <p className="header-description">
            A modern, full-stack todo application built with Next.js ! Please enter your task and check the also is it quite tasty ? 😉
          </p>
          <div className="header-badges">
            <span className="badge badge-blue">
              Next.js 14
            </span>
            <span className="badge badge-green">
              TypeScript
            </span>
            <span className="badge badge-purple">
              Tailwind CSS
            </span>
            <span className="badge badge-yellow">
              API Routes
            </span>
          </div>
        </header>

        {/* Error Display */}
        {error && (
          <Card className="error-card">
            <CardContent className="error-content">
              <div className="error-flex">
                <AlertCircle className="error-icon" />
                <div className="error-text">
                  <h3 className="error-title">Error</h3>
                  <p className="error-message">{error}</p>
                </div>
                <button
                  onClick={refetch}
                  className="retry-button"
                >
                  <RefreshCw className="h-4 w-4" />
                  Retry
                </button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Overview */}
        <TodoStats stats={stats} />

        {/* Add Todo Form */}
        <AddTodo onAddTodo={createTodo} />

        {/* Todo List */}
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />

        {/* Footer */}
        <footer className="home-footer">
          <Card className="footer-card">
            <CardContent className="footer-content">
              <div className="space-y-3">
                <h3 className="footer-title">
                  Next.js Fundamentals Demonstrated
                </h3>
                <div className="features-grid">
                  <div className="space-y-2">
                    <div className="feature-item">
                      <div className="feature-dot dot-blue"></div>
                      <span>App Router with Server & Client Components</span>
                    </div>
                    <div className="feature-item">
                      <div className="feature-dot dot-green"></div>
                      <span>RESTful API Routes with TypeScript</span>
                    </div>
                    <div className="feature-item">
                      <div className="feature-dot dot-purple"></div>
                      <span>Custom Hooks for State Management</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="feature-item">
                      <div className="feature-dot dot-yellow"></div>
                      <span>Responsive Design with Tailwind CSS</span>
                    </div>
                    <div className="feature-item">
                      <div className="feature-dot dot-red"></div>
                      <span>Error Handling & Loading States</span>
                    </div>
                    <div className="feature-item">
                      <div className="feature-dot dot-indigo"></div>
                      <span>Modern UX with Smooth Animations</span>
                    </div>
                  </div>
                </div>
                <p className="footer-note">
                  Built to demonstrate clean code architecture, modern React patterns, 
                  and Next.js best practices for scalable applications.
                </p>
              </div>
            </CardContent>
          </Card>
        </footer>
      </div>
    </div>
  );
}
