import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) =>
        setUsers(data.map(u => ({ ...u, location: `${u.address?.street}, ${u.address?.city}`
          }))
        )
      );
  }, []);

  const handleDelete = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    }).then(() => {
      alert("User deleted (fake, doesn’t persist!)");
      setUsers(users.filter((u) => u.id !== id));
    });
  };

  return (
    <div>
      <Link to="/create" className="btn btn-primary mb-3">+ Create User</Link>
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Name</th><th>Email</th><th>Phone</th><th>Location</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>{u.location}</td>
              <td>
                <Link to={`/view/${u.id}`} className="btn btn-warning btn-sm me-2">View</Link>
                <Link to={`/edit/${u.id}`} className="btn btn-success btn-sm me-2">Edit</Link>
                <button onClick={() => handleDelete(u.id)} className="btn btn-danger btn-sm">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
