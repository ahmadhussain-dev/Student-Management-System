import React from "react";
import { Link } from "react-router-dom";

function StudentsList({ students, deleteStudent }) {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 font-sans">
      <div className="mx-auto w-full max-w-5xl rounded-xl bg-white p-6 shadow-lg">
        <h1 className="text-center text-3xl font-bold text-gray-800">
          All Registered Students
        </h1>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-black text-white">
                <th className="border border-gray-300 px-4 py-3">Name</th>
                <th className="border border-gray-300 px-4 py-3">Roll No</th>
                <th className="border border-gray-300 px-4 py-3">
                  Department
                </th>
                <th className="border border-gray-300 px-4 py-3">Semester</th>
                <th className="border border-gray-300 px-4 py-3">
                  Registration Date
                </th>
                <th className="border border-gray-300 px-4 py-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    className="border border-gray-300 px-4 py-6 text-center text-gray-500"
                  >
                    No students registered yet.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student._id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3 text-center">
                      {student.name}
                    </td>

                    <td className="border border-gray-300 px-4 py-3 text-center">
                      {student.rollNo}
                    </td>

                    <td className="border border-gray-300 px-4 py-3 text-center">
                      {student.department}
                    </td>

                    <td className="border border-gray-300 px-4 py-3 text-center">
                      {student.semester}
                    </td>

                    <td className="border border-gray-300 px-4 py-3 text-center">
                      {new Date(student.registrationDate).toDateString()}
                    </td>

                    <td className="border border-gray-300 px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <Link
                          to={`/edit-student/${student._id}`}
                          className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white transition hover:bg-blue-700"
                        >
                          Edit
                        </Link>

                        <button
                          onClick={() => deleteStudent(student._id)}
                          className="rounded-md bg-red-600 px-3 py-1 text-sm text-white transition hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <Link
          to="/"
          className="mt-6 inline-block rounded-md bg-black px-4 py-2 text-white transition hover:bg-gray-800"
        >
          Add New Student
        </Link>
      </div>
    </div>
  );
}

export default StudentsList;