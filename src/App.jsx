import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import AddStudent from "./Home";
import StudentsList from "./StudentsList";
import EditStudent from "./EditStudent";

function App() {
  const [students, setStudents] = useState([
    {
      _id: "1",
      name: "Ahmad Hussain",
      rollNo: "101",
      department: "BSIT",
      semester: 7,
      registrationDate: new Date(),
    },
  ]);

  const addStudent = (student) => {
    const newStudent = {
      _id: Date.now().toString(),
      ...student,
      registrationDate: new Date(),
    };

    setStudents([...students, newStudent]);
  };

  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents(students.filter((student) => student._id !== id));
    }
  };

  const updateStudent = (id, updatedStudent) => {
    setStudents(
      students.map((student) =>
        student._id === id
          ? {
              ...student,
              ...updatedStudent,
            }
          : student
      )
    );
  };

  return (
    <Routes>
      <Route path="/" element={<AddStudent addStudent={addStudent} />} />

      <Route
        path="/students"
        element={
          <StudentsList students={students} deleteStudent={deleteStudent} />
        }
      />

      <Route
        path="/edit-student/:id"
        element={
          <EditStudent students={students} updateStudent={updateStudent} />
        }
      />
    </Routes>
  );
}

export default App;