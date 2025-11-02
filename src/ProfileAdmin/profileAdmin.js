import React, { useState } from "react";
import "./ProfileAdmin.css"; // We'll create this next

export default function ProfileAdmin() {
  const [admin, setAdmin] = useState({
    name: "Hamza Dayekh",
    email: "hamza.dayekh@edu.com",
    role: "Platform Administrator",
    about: "Oversees all products, tutors, and system performance.",
    joined: "March 2024",
  });

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(admin);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSave = () => {
    setAdmin(form);
    setEditMode(false);
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Admin Avatar"
          className="profile-avatar"
        />

        {!editMode ? (
          <>
            <h2>{admin.name}</h2>
            <p className="profile-role">{admin.role}</p>
            <p>Email: {admin.email}</p>
            <p>About: {admin.about}</p>
            <p>Joined: {admin.joined}</p>
            <button className="edit-btn" onClick={() => setEditMode(true)}>
              Edit Profile
            </button>
          </>
        ) : (
          <>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
            />
            <input
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="Role"
            />
            <textarea
              name="about"
              value={form.about}
              onChange={handleChange}
              placeholder="About"
            />
            <button className="save-btn" onClick={handleSave}>
              Save
            </button>
          </>
        )}
      </div>
    </div>
  );
}
