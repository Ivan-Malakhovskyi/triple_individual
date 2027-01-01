import { useSelector } from "react-redux";
import {
  selectIsLoading,
  selectIsError,
  selectVisibleUsers,
} from "@/redux/selectors";
import styles from "./UserList.module.css";
import { UserListItem } from "./UserListItem";
import { Spinner } from "./Spinner";
import { selectAllUsers } from "@/redux/usersSlice";

export const UsersList = () => {
  // const { users, filters } = useSelector(selectVisibleUsers);
  const isLoading = useSelector(selectIsLoading);
  const isError = useSelector(selectIsError);
  const users1 = useSelector(selectAllUsers);

  // const isUsersEmpty = users.length === 0;
  // const showEmptyContactsList = isUsersEmpty && !isLoading && !filters;
  // const showEmptyFilters = isUsersEmpty && filters.length > 0;
  // const showSpinner = isLoading && !isError;

  return (
    <>
      <ul className={styles.user_list}>
        {users1.length > 0 &&
          users1.map(user => <UserListItem key={user.id} user={user} />)}
      </ul>

      {/* {showEmptyContactsList && <p>No one contact detected</p>}

      {showEmptyFilters && (
        <p>
          Contact with name <b>{filters}</b> was not found
        </p>
      )}

      {showSpinner && <Spinner />} */}
    </>
  );
};
