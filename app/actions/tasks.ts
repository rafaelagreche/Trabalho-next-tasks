// app/actions/tasks.ts
'use server';

import { revalidatePath } from 'next/cache';

// Definir tipos corretos
type TaskStatus = 'pendente' | 'concluída';

interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
}

interface TaskData {
  title: string;
  description?: string;
}

// Dados mock para desenvolvimento
let tasks: Task[] = [
  { id: 1, title: "Estudar Next.js", description: "Aprender server actions", status: "pendente" },
  { id: 2, title: "Fazer compras", description: "Comprar alimentos", status: "concluída" },
  { id: 3, title: "Reunião com equipe", description: "Planejamento do projeto", status: "pendente" },
];

export async function getTasks() {
  // Simula delay de API
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...tasks];
}

export async function createTask(formData: TaskData) {
  try {
    const newTask: Task = {
      id: Date.now(),
      title: formData.title,
      description: formData.description || '', // Garante que description nunca será undefined
      status: 'pendente'
    };
    tasks.push(newTask);
    revalidatePath('/');
    return { success: true, task: newTask };
  } catch (error) {
    console.error('Error creating task:', error);
    return { success: false };
  }
}

export async function getTaskById(id: number) {
  return tasks.find(task => task.id === id) || null;
}

export async function updateTask(id: number, updatedData: { title?: string; description?: string; status?: TaskStatus }) {
  try {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
      tasks[taskIndex] = { 
        ...tasks[taskIndex], 
        ...updatedData,
        description: updatedData.description !== undefined ? updatedData.description : tasks[taskIndex].description
      };
      revalidatePath('/');
      return { success: true, task: tasks[taskIndex] };
    }
    return { success: false };
  } catch (error) {
    console.error('Error updating task:', error);
    return { success: false };
  }
}

export async function deleteTask(id: number) {
  try {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
      tasks.splice(taskIndex, 1);
      revalidatePath('/');
      return { success: true };
    }
    return { success: false };
  } catch (error) {
    console.error('Error deleting task:', error);
    return { success: false };
  }
}

export async function addTask(taskData: { title: string; description?: string }) {
  return createTask(taskData);
}