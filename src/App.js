import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [student, setStudent] = useState({
    name: "Varshini",
    rollNo: "24WH1A05X1",
    branch: "CSE",
    year: "2nd Year",
    email: "varshini@example.com"
  });

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState(student);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setStudent(formData);
    setEditMode(false);
  };

  return (
    <div className="container">
      <h1>Student Profile</h1>

      {!editMode ? (
        <div className="card">
          <p><b>Name:</b> {student.name}</p>
          <p><b>Roll No:</b> {student.rollNo}</p>
          <p><b>Branch:</b> {student.branch}</p>
          <p><b>Year:</b> {student.year}</p>
          <p><b>Email:</b> {student.email}</p>

          <button onClick={() => setEditMode(true)}>Edit Profile</button>
        </div>
      ) : (
        <div className="card">
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" />
          <input name="rollNo" value={formData.rollNo} onChange={handleChange} placeholder="Roll No" />
          <input name="branch" value={formData.branch} onChange={handleChange} placeholder="Branch" />
          <input name="year" value={formData.year} onChange={handleChange} placeholder="Year" />
          <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" />

          <button onClick={handleSave}>Save</button>
        </div>
      )}
    </div>
  );
}