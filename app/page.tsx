"use client";

import React, { useEffect, useState } from 'react';
import {
  Container, Typography, Box, TextField, Button, List,
  ListItem, ListItemText, Checkbox, IconButton, Paper,
  Chip, Stack, CircularProgress, Alert
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import EditIcon from '@mui/icons-material/Edit'; // Useful addition

import { createTaskAction, deleteTaskAction, getUserTasksAction, toggleTaskAction, updateTaskAction } from './data/task/task-data';
import { getSession } from './utils/auth';
import { Task } from '@/generated/prisma/client';

export default function DashboardPage() {
  const [todoList, setTodoList] = useState<Task[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // EDITING STATE
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  const load = async () => {
    try {
      const user = await getSession();
      if (!user) return;
      const result = await getUserTasksAction({ userId: user.id });
      if (result.error) throw new Error(result.error);
      setTodoList(result.data);
    } catch (err) {
      setError("Failed to load your tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleUpdate = async (id: string) => {
    if (!editingTitle.trim()) {
      setEditingId(null);
      return;
    }

    // Optimistic Update
    setTodoList(prev => prev?.map(t => t.id === id ? { ...t, title: editingTitle } : t) || null);
    setEditingId(null);

    const result = await updateTaskAction(id, editingTitle);
    if (result.error) load(); // Revert if fails
  };

  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) return;
    setIsSubmitting(true);
    const result = await createTaskAction(newTaskTitle);
    if (result.data) {
      setTodoList((prev) => (prev ? [result.data, ...prev] : [result.data]));
      setNewTaskTitle("");
    }
    setIsSubmitting(false);
  };

  const handleToggle = async (task: Task) => {
    setTodoList(prev => prev?.map(t => t.id === task.id ? { ...t, completed: !t.completed } : t) || null);
    const result = await toggleTaskAction(task.id, task.completed);
    if (result.error) load();
  };

  const handleDelete = async (id: string) => {
    setTodoList(prev => prev?.filter(t => t.id !== id) || null);
    const result = await deleteTaskAction(id);
    if (result.error) load();
  };

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <CircularProgress />
    </Box>
  );

  return (
    <Box sx={{ bgcolor: '#f4f6f8', minHeight: '100vh', py: 6 }}>
      <Container maxWidth="sm">
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#1a2027', mb: 1 }}>Focus.</Typography>
          <Typography variant="body1" color="text.secondary">Welcome back.</Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Paper elevation={0} sx={{ p: 1, mb: 4, borderRadius: 3, border: '1px solid #e0e0e0' }}>
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              placeholder="Add a new task..."
              variant="standard"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
              InputProps={{ disableUnderline: true }}
              sx={{ ml: 2, py: 1 }}
            />
            <Button
              variant="contained"
              onClick={handleAddTask}
              disabled={isSubmitting}
              sx={{ borderRadius: 2, fontWeight: 'bold' }}
            >
              {isSubmitting ? <CircularProgress size={20} color="inherit" /> : <AddIcon />}
            </Button>
          </Stack>
        </Paper>

        <List sx={{ mt: 1 }}>
          {todoList?.map((task) => (
            <Paper key={task.id} elevation={0} sx={{
              mb: 1.5, borderRadius: 3, border: '1px solid',
              borderColor: task.completed ? 'transparent' : '#e0e0e0',
              bgcolor: task.completed ? 'rgba(0,0,0,0.02)' : 'white',
            }}>
              <ListItem
                secondaryAction={
                  <IconButton edge="end" onClick={() => handleDelete(task.id)} sx={{ color: '#ff5252' }}>
                    <DeleteOutlineIcon />
                  </IconButton>
                }
              >
                <Checkbox
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                  icon={<RadioButtonUncheckedIcon />}
                  checkedIcon={<CheckCircleIcon color="success" />}
                  sx={{ mr: 1 }}
                />

                {editingId === task.id ? (
                  <TextField
                    fullWidth
                    variant="standard"
                    autoFocus
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    onBlur={() => handleUpdate(task.id)}
                    onKeyDown={(e) => e.key === 'Enter' && handleUpdate(task.id)}
                    InputProps={{ disableUnderline: true }}
                    sx={{
                      '& .MuiInputBase-input': { fontWeight: 500, py: 0 }
                    }}
                  />
                ) : (
                  <ListItemText
                    primary={task.title}
                    onClick={() => {
                      setEditingId(task.id);
                      setEditingTitle(task.title);
                    }}
                    primaryTypographyProps={{
                      sx: {
                        fontWeight: 500,
                        cursor: 'text',
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? 'text.secondary' : 'text.primary'
                      }
                    }}
                  />
                )}

                {task.completed && <Chip label="Done" size="small" color="success" variant="outlined" sx={{ ml: 1, height: 20, fontSize: '0.65rem' }} />}
              </ListItem>
            </Paper>
          ))}
        </List>
      </Container>
    </Box>
  );
}