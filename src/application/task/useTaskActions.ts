import {useEffect, useState} from "react";
import type { Task } from "../../domain/task/task.types";
import validateTaskTitle from "../../domain/task/task.validators";
import generateId from "../../shared/generateId.util";
import { addTaskDB, loadTaskDB, deleteDB } from "../../infrastructure/task/task.db";

export default function useTaskActions() {
  const [tasks, setTasks] = useState<Task[]>([]);

useEffect(() => {
    async function cargarDatos() {
        try {
            const tareasGuardadas = await loadTaskDB();
            console.log(tareasGuardadas[1]);
            setTasks(tareasGuardadas);
        } catch (error) {
            console.error("Error al cargar:", error);
        }
    }
    cargarDatos();
}, []);

  const addTask = (title: string, file: File) => {

        if (!validateTaskTitle(title))
        return;

        const newTask: Task = {
        id: generateId(),
        title,
        file,
        completed: false,
        addedAt: new Date(),
        }
        console.log(tasks);
        const updatedTasks = [...tasks, newTask];
        setTasks(updatedTasks);
        addTaskDB(newTask);
  }

  const onComplete = (id: string) => {
    let indice: number  = 0;
    const updatedTasks = tasks.map((task, i) => {
      if (task.id === id) {
        indice = i;
        return {
          ...task,
          completed: !task.completed,
        }
      }
      return task;
    });
    setTasks(updatedTasks);
    addTaskDB(updatedTasks[indice]);

  }

  const onDelete = (id: string) => {
      const updateTask  = tasks.filter((task) => task.id !== id);

      setTasks(updateTask);
      deleteDB(id);
  }

  const onDeleteFile = (id: string) => {
      let indice: number  = 0;
      const updatedTasks = tasks.map((task, i) => {
          if (task.id === id) {
              indice = i;
              return {
                  ...task,
                  file: null,
              }
          }
          return task;
      });
      setTasks(updatedTasks);
      addTaskDB(updatedTasks[indice]);
  }

  return {
    tasks,
    addTask,
    onComplete,
    onDelete,
    onDeleteFile,
  }
}
