import { useDispatch, useSelector } from "react-redux";
import { fetchDeleteUser, fetchToggleStatus } from "@/redux/operations";
import { selectIsLoading } from "@/redux/selectors";
import { Spinner } from "./Spinner";

export const UserListItem = ({ user }) => {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectIsLoading);

  const handleDelete = () => dispatch(fetchDeleteUser(user.id));
  const handleToggle = () => dispatch(fetchToggleStatus(user));

  return (
    <li key={user.id}>
      <input
        type="checkbox"
        checked={user.status}
        name="status"
        onChange={handleToggle}
      />
      <h2>{user.name}</h2>
      <p>{user.ender}</p>
      <p>{user.phone}</p>
      <button type="button" onClick={handleDelete}>
        {isLoading ? <Spinner width={20} height={20} /> : "Delete user"}
      </button>
    </li>
  );
};
