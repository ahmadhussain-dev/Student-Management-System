import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AddStudent({ addStudent }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    rollNo: "",
    department: "",
    semester: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addStudent(formData);

    setFormData({
      name: "",
      rollNo: "",
      department: "",
      semester: "",
    });

    navigate("/students");
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 font-sans">
      <div className="mx-auto w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
          Add Student
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Enter student name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-black focus:ring-1 focus:ring-black"
          />

          <input
            type="text"
            name="rollNo"
            placeholder="Enter roll number"
            required
            value={formData.rollNo}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-black focus:ring-1 focus:ring-black"
          />

          <input
            type="text"
            name="department"
            placeholder="Enter department"
            required
            value={formData.department}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-black focus:ring-1 focus:ring-black"
          />

          <input
            type="number"
            name="semester"
            placeholder="Enter semester"
            required
            value={formData.semester}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-4 py-2 outline-none focus:border-black focus:ring-1 focus:ring-black"
          />

          <button
            type="submit"
            className="w-full rounded-md bg-black px-4 py-2 font-medium text-white transition hover:bg-gray-800"
          >
            Add Student
          </button>
        </form>

        <Link
          to="/students"
          className="mt-5 block text-center font-medium text-black underline"
        >
          View All Students
        </Link>
      </div>
    </div>
  );
}

export default AddStudent;