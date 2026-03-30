import { useEffect, useState } from "react";

const Home = () => {
    const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    padding: "20px"
  },
  card: {
    width: "280px",
    background: "#f5f5f5",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  image: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    marginBottom: "10px"
  }
};
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div style={styles.container}>
      {users.map(user => (
        <div key={user.id} style={styles.card}>
          
          {/* Profile Image */}
          <img
            src={`https://i.pravatar.cc/150?img=${user.id}`}
            alt="profile"
            style={styles.image}
          />

          {/* Name */}
          <h2>Name: {user.name}</h2>

          {/* Mapping fields */}
          <p><b>Job Title:</b> {user.company.bs}</p>
          <p><b>Department:</b> {user.company.name}</p>
          <p><b>Office Phone:</b> {user.phone}</p>
          <p><b>Mobile:</b> {user.phone}</p>
          <p><b>Email:</b> {user.email}</p>

        </div>
      ))}
    </div>
  );
};

export default Home;