import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditUser() {
  const { id } = useParams();
  const [form, setForm] = useState({ name: "", email: "", phone: "", location: "" });
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => setForm(data));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => {
        alert("User updated");
        navigate("/");
      });
  };

  return (
    <div>
      <h3>Edit User</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} className="form-control mb-2"/>
        <input name="email" value={form.email} onChange={handleChange} className="form-control mb-2"/>
        <input name="phone" value={form.phone} onChange={handleChange} className="form-control mb-2"/>
        <input name="street" value={form.location} onChange={handleChange} className="form-control mb-2"/>
        <input name="city" value={form.city} onChange={handleChange} className="form-control mb-2"/>
        <button className="btn btn-success">Update</button>
      </form>
    </div>
  );
}
