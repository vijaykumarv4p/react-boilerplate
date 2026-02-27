import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchUsers, selectUsers, selectUsersError, selectUsersLoading } from "@/features/users/usersSlice";

export function UsersPage() {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const isLoading = useAppSelector(selectUsersLoading);
  const error = useAppSelector(selectUsersError);

  useEffect(() => {
    if (!users.length) {
      void dispatch(fetchUsers());
    }
  }, [dispatch, users.length]);

  return (
    <section className="card">
      <h2>Users(API)</h2>
      <p>This data is loaded through Axios + Redux async thunk.</p>

      {isLoading && <p>Loading users...</p>}
      {error && <p className="error">{error}</p>}

      <ul className="list">
        {users.map((user) => (
          <li key={user.id} className="list-item">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
