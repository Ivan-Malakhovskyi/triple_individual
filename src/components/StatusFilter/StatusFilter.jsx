import { useDispatch, useSelector } from "react-redux";
import { setStatusFilter } from "@/redux/filtersSlice";
import { selectStatusFilter } from "@/redux/selectors";
import { btnList } from "@/constants/btnList";
import { Button } from "../Button/";
import css from "./StatusFilter.module.css";

export const StatusFilter = () => {
  const dispatch = useDispatch();
  const activeFilter = useSelector(selectStatusFilter);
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
