import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://6a4e600de785c9ef536cbd48.mockapi.io",
});

const getAllTasks = async () => {
  const { data } = await apiClient.get("/tasks");

  return data;
};

const createTask = async text => {
  const { data } = await apiClient.post("/tasks", {
    text,
  });

  return data;
};

const deleteTaskById = async id => {
  const { data } = await apiClient.delete(`/tasks/${id}`);

  return data;
};

const toggleCompleted = async task => {
  const { data } = await apiClient.put(`/tasks/${task.id}`, {
    completed: !task.completed,
  });
  return data;
};

export { getAllTasks, createTask, deleteTaskById, toggleCompleted };
