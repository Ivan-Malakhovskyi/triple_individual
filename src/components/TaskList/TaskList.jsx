import { useSelector } from "react-redux";
import { getStatusFilter, getTasks } from "@/redux/selectors";
import { statusFilters } from "@/constants/statusFilter";
import { Task } from "../Task";
import css from "./TaskList.module.css";
import { Spinner } from "../Spinner";

export const TaskList = () => {
  const { items, isLoading, error } = useSelector(getTasks);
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

  const showTasks = items.length > 0 && !isLoading && !error;
  const showError = error && !isLoading;

  return (
    <>
      {showTasks && (
        <ul className={css.list}>
          {items.length > 0 &&
            getVisibleTasks(items, statusFilter).map(task => (
              <li className={css.listItem} key={task.id}>
                <Task task={task} />
              </li>
            ))}
        </ul>
      )}

      {showError && <h1>Happened error 🙎‍♂️</h1>}
      {isLoading && <Spinner />}
    </>
  );
};
