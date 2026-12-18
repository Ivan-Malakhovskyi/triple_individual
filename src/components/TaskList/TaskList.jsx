import { useSelector } from "react-redux";
import { getStatusFilter, getTasks } from "@/redux/selectors";
import { statusFilters } from "@/constants/statusFilter";
import { Task } from "../Task";
import css from "./TaskList.module.css";

export const TaskList = () => {
  const { items } = useSelector(getTasks);
  const statusFilter = useSelector(getStatusFilter);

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
      {items.length > 0 &&
        getVisibleTasks(items, statusFilter).map(task => (
          <li className={css.listItem} key={task.id}>
            <Task task={task} />
          </li>
        ))}
    </ul>
  );
};
