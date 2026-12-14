import { useSelector } from "react-redux";
import { Task } from "../Task/Task";
import css from "./TaskList.module.css";
import { statusFilters } from "@/constants/statusFilter";

export const TaskList = () => {
  const tasks = useSelector(state => state.tasks);
  const statusFilter = useSelector(state => state.filters.status);

  const getVisibleTasks = (tasksList, filters) => {
    switch (filters) {
      case statusFilters.active:
        return tasksList.filter(item => !item.completed);

      case statusFilters.completed:
        return tasksList.filter(item => item.completed);

      default:
        return tasksList;
    }
  };

  return (
    <ul className={css.list}>
      {getVisibleTasks(tasks, statusFilter).map(task => (
        <li className={css.listItem} key={task.id}>
          <Task task={task} />
        </li>
      ))}
    </ul>
  );
};
