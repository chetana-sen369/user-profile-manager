import { useParams, useLocation, useNavigate } from "react-router-dom";
import { data } from "../hooks/data.js";
import "../styles/UserProfile.css";

const UserProfile = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { users, loading, error } = data();
  const userFromState = location.state?.user;

  if (loading) return <p className="loading">Loading profile...</p>;
  if (error) return <p className="error">{error}</p>;

  const user = userFromState || users.find((u) => u.id === parseInt(id));
  if (!user) return <p className="error">User not found!</p>;

  return (
    <div className="profile-container">
      
      <div className="profile-card">
        <div className="avatar">{user.name[0]}</div>
        <h2>{user.name}</h2>
        <p><strong>Email: </strong>{user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
       <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Company:</strong> {user.company?.name}</p>
        <button className="back-button" onClick={() => navigate("/")}>  Home</button>
      </div>
      
      
    
    </div>
  );
};

export default UserProfile;