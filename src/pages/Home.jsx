import { data } from "../hooks/data";
import UserList from "../components/UserList";
import "../styles/Home.css";

const Home = () => {
  const { users, loading, error } = data();

  if (loading) return <p className="loading">Loading users...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="home-container">
      <h1>User Profile Manager</h1>
      <UserList users={users} />
    </div>
  );
};

export default Home;