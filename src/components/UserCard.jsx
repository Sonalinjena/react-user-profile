import { Link } from "react-router-dom";

const UserCard = ({ user }) => {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>

      <Link to={`/user/${user.id}`}>
        <button>View Profile</button>
      </Link>
    </div>
  );
};

export default UserCard;