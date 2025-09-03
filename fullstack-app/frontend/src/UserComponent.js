import React, { useState, useEffect } from "react";
import axios from "axios";

function UserComponent() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    axios.get("http://localhost:5000/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };

  const addUser = () => {
    if (!name) return;
    axios.post("http://localhost:5000/users", { name })
      .then(() => {
        setName("");
        fetchUsers();
      })
      .catch(err => console.error(err));
  };

  const deleteUser = (id) => {
    axios.delete(`http://localhost:5000/users/${id}`)
      .then(() => fetchUsers())
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h1>Users</h1>
      <input 
        type="text" 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={addUser}>Add User</button>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.name} 
            <button onClick={() => deleteUser(user.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserComponent;
