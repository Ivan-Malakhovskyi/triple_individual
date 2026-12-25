import { useSelector } from "react-redux";
import {
  selectIsError,
  selectIsLoading,
  selectStatusFilter,
  selectTasks,
  selectVisibleTasks,
} from "@/redux/selectors";
import { statusFilters } from "@/constants/statusFilter";
import { Task } from "../Task";
import css from "./TaskList.module.css";
import { Spinner } from "../Spinner";

export const TaskList = () => {
  const items = useSelector(selectVisibleTasks);
  const isLoading = useSelector(selectIsLoading);
  const isError = useSelector(selectIsError);

  const showTasks = items.length > 0 && !isLoading && !isError;
  const showError = isError && !isLoading;

  return (
    <>
      {showTasks && (
        <ul className={css.list}>
          {items.length > 0 &&
            items.map(task => (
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
