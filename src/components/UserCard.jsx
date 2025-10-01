import { Link } from "react-router-dom";
import "../styles/UserCard.css";

const UserCard = ({ user }) => (
  <div className="user-card">
    <div className="avatar">{user.name[0]}</div>
    <h3>{user.name}</h3>
    <p>{user.email}</p>
    <Link to={`/profile/${user.id}`} state={{ user }} className="view-button">
      View Profile
    </Link>
  </div>
);

export default UserCard;