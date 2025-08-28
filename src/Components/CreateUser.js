import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateUser() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" , location: ""});
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => {
        alert("User created (fake, doesn’t persist!)");
        navigate("/");
      });
  };

  return (
    <div>
      <h3>Create User</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" className="form-control mb-2" onChange={handleChange}/>
        <input name="email" placeholder="Email" className="form-control mb-2" onChange={handleChange}/>
        <input name="phone" placeholder="Phone" className="form-control mb-2" onChange={handleChange}/>
        <input name="location" placeholder="Location" className="form-control mb-2" onChange={handleChange}/>

        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}
