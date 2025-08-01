'use client';

import { CheckCircle2, Clock, AlertTriangle, ListTodo } from 'lucide-react';
import { Card, CardContent } from './ui/Card';
import './TodoStats.css';

interface TodoStatsProps {
  stats: {
    total: number;
    completed: number;
    pending: number;
    highPriority: number;
  };
}

export function TodoStats({ stats }: TodoStatsProps) {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const statItems = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: ListTodo,
      iconClass: 'icon-blue',
      bgClass: 'stat-icon-blue',
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle2,
      iconClass: 'icon-green',
      bgClass: 'stat-icon-green',
    },
    {
      label: 'Pending',
      value: stats.pending,
      icon: Clock,
      iconClass: 'icon-yellow',
      bgClass: 'stat-icon-yellow',
    },
    {
      label: 'High Priority',
      value: stats.highPriority,
      icon: AlertTriangle,
      iconClass: 'icon-red',
      bgClass: 'stat-icon-red',
    },
  ];

  return (
    <div className="stats-grid">
      {statItems.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.label} className="stat-card">
            <CardContent className="stat-content">
              <div className="stat-flex">
                <div className="stat-info">
                  <p className="stat-label">{item.label}</p>
                  <p className="stat-value">{item.value}</p>
                  {item.label === 'Completed' && stats.total > 0 && (
                    <p className="stat-percentage">{completionRate}% complete</p>
                  )}
                </div>
                <div className={`stat-icon ${item.bgClass}`}>
                  <Icon className={`h-6 w-6 ${item.iconClass}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}