import { employees, tasks as initialTasks } from '../data/data';

const TASKS_STORAGE_KEY = 'taskManagementTasks';

const loadTasks = () => {
  const savedTasks = localStorage.getItem(TASKS_STORAGE_KEY);
  if (savedTasks) {
    try {
      return JSON.parse(savedTasks);
    } catch {
      return [...initialTasks];
    }
  }
  return [...initialTasks];
};

const saveTasks = (tasks) => {
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
};

const getTaskIdFromUrl = (url) => {
  const match = url.match(/\/tasks\/(\d+)/);
  return match ? Number(match[1]) : null;
};

const api = {
  get: async (url) => {
    if (url.startsWith('/employees/')) {
      const employeeId = url.split('/')[2];
      const user = employees.find((emp) => emp.employeeId === employeeId) || null;
      return { data: user };
    }

    if (url === '/tasks') {
      return { data: loadTasks() };
    }

    throw new Error(`Unsupported GET request: ${url}`);
  },

  post: async (url, payload) => {
    if (url === '/tasks') {
      const tasks = loadTasks();
      const nextId = tasks.length ? Math.max(...tasks.map((task) => task.id)) + 1 : 1;
      const newTask = { id: nextId, ...payload };
      const updatedTasks = [...tasks, newTask];
      saveTasks(updatedTasks);
      return { data: newTask };
    }

    throw new Error(`Unsupported POST request: ${url}`);
  },

  put: async (url) => {
    if (url.endsWith('/complete')) {
      const id = getTaskIdFromUrl(url);
      const tasks = loadTasks();
      const updatedTasks = tasks.map((task) =>
        task.id === id ? { ...task, status: 'Completed' } : task
      );
      saveTasks(updatedTasks);
      return { data: updatedTasks.find((task) => task.id === id) };
    }

    throw new Error(`Unsupported PUT request: ${url}`);
  },

  delete: async (url) => {
    const id = getTaskIdFromUrl(url);
    const tasks = loadTasks().filter((task) => task.id !== id);
    saveTasks(tasks);
    return { data: null };
  }
};

export default api;
