import { useDispatch, useSelector } from "react-redux";
import { setStatusFilter } from "@/redux/filtersSlice";
import { Button } from "../Button/";
import css from "./StatusFilter.module.css";
import { statusFilters } from "../constants";
import { getStatusFilter } from "@/redux/selectors";

const btnList = [
  {
    id: crypto.randomUUID(),
    status: statusFilters.all,
    text: "All",
  },
  {
    id: crypto.randomUUID(),
    status: statusFilters.active,
    text: "Active",
  },
  {
    id: crypto.randomUUID(),
    status: statusFilters.completed,
    text: "Completed",
  },
];

export const StatusFilter = () => {
  const dispatch = useDispatch();
  const activeFilter = useSelector(getStatusFilter);
  const handleChangeFilter = filter => dispatch(setStatusFilter(filter));

  return (
    <div className={css.wrapper}>
      {btnList.map(({ id, text, status }) => (
        <Button
          key={id}
          selected={status === activeFilter}
          onClick={() => handleChangeFilter(status)}
        >
          {text}
        </Button>
      ))}
    </div>
  );
};
