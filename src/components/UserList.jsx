import UserCard from "./UserCard";
import "../styles/UserList.css";

const UserList = ({ users }) => (
  <div className="user-list">
    {users.map((u) => (
      <UserCard key={u.id} user={u} />
    ))}
  </div>
);

export default UserList;