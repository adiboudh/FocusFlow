
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { PlusIcon, Trash2Icon, ListChecksIcon } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

interface FocusAgendaProps {
  // This component will manage its own state internally
  // It can be reset from the parent by changing its `key` prop
}

export function FocusAgenda({}: FocusAgendaProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskText, setNewTaskText] = useState('');

  const handleAddTask = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (newTaskText.trim()) {
      const newTask: Task = {
        id: Date.now(),
        text: newTaskText.trim(),
        completed: false,
      };
      setTasks([...tasks, newTask]);
      setNewTaskText('');
    }
  };

  const handleToggleTask = (id: number) => {
    setTasks(tasks.map(task => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const handleClearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  return (
    <Card className="shadow-md rounded-lg w-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center text-xl font-medium text-primary">
          <ListChecksIcon className="mr-2 h-5 w-5" />
          Focus Agenda
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <form onSubmit={handleAddTask} className="flex items-center gap-2">
          <Input
            type="text"
            placeholder="Add a task for this session..."
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            className="flex-grow"
          />
          <Button type="submit" size="icon">
            <PlusIcon className="h-5 w-5" />
            <span className="sr-only">Add Task</span>
          </Button>
        </form>
        <ScrollArea className="h-40 w-full rounded-md border p-3 bg-muted/30">
          {tasks.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">No tasks for this session yet.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {tasks.map(task => (
                <div key={task.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-primary/10">
                  <Checkbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={() => handleToggleTask(task.id)}
                  />
                  <label
                    htmlFor={`task-${task.id}`}
                    className={`flex-grow text-sm cursor-pointer ${
                      task.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                    }`}
                  >
                    {task.text}
                  </label>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
        {tasks.some(t => t.completed) && (
            <Button variant="outline" size="sm" onClick={handleClearCompleted} className="w-full">
                <Trash2Icon className="mr-2 h-4 w-4" />
                Clear Completed
            </Button>
        )}
      </CardContent>
    </Card>
  );
}
