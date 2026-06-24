import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

function EditStudent({ students, updateStudent }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const selectedStudent = students.find((student) => student._id === id);

  const [formData, setFormData] = useState({
    name: selectedStudent ? selectedStudent.name : "",
    rollNo: selectedStudent ? selectedStudent.rollNo : "",
    department: selectedStudent ? selectedStudent.department : "",
    semester: selectedStudent ? selectedStudent.semester : "",
  });

  if (!selectedStudent) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="rounded-xl bg-white p-6 text-center shadow-lg">
          <h1 className="text-2xl font-bold text-red-600">
            Student not found
          </h1>

          <Link
            to="/students"
            className="mt-4 inline-block rounded-md bg-black px-4 py-2 text-white"
          >
            Back to Students
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updateStudent(id, formData);

    navigate("/students");
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 font-sans">
      <div className="mx-auto w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
          Edit Student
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
            Update Student
          </button>
        </form>

        <Link
          to="/students"
          className="mt-5 block text-center font-medium text-black underline"
        >
          Back to Students
        </Link>
      </div>
    </div>
  );
}

export default EditStudent;