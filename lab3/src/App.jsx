import { useCallback, useState } from "react";
import Header from "./components/Header";
import SearchFilter from "./components/SearchFilter";
import StudentCounter from "./components/StudentCounter";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import useStudents, { majors } from "./hooks/useStudents";
import "./App.css";

function StudentManagement() {
  const { theme } = useTheme();
  const [editingStudent, setEditingStudent] = useState(null);

  const {
    filteredStudents,
    totalStudents,
    searchKeyword,
    setSearchKeyword,
    selectedMajor,
    setSelectedMajor,
    addStudent,
    updateStudent,
    deleteStudent,
  } = useStudents();

  const handleSubmitStudent = useCallback(
    (student) => {
      if (student.id) {
        updateStudent(student);
        setEditingStudent(null);
      } else {
        addStudent(student);
      }
    },
    [addStudent, updateStudent]
  );

  const handleEditStudent = useCallback((student) => {
    setEditingStudent(student);
  }, []);

  const handleDeleteStudent = useCallback(
    (id) => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this student?"
      );

      if (confirmed) {
        deleteStudent(id);

        if (editingStudent?.id === id) {
          setEditingStudent(null);
        }
      }
    },
    [deleteStudent, editingStudent]
  );

  const handleCancelEdit = useCallback(() => {
    setEditingStudent(null);
  }, []);

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <Header />

        <StudentForm
          majors={majors}
          editingStudent={editingStudent}
          onSubmit={handleSubmitStudent}
          onCancel={handleCancelEdit}
        />

        <SearchFilter
          majors={majors}
          searchKeyword={searchKeyword}
          setSearchKeyword={setSearchKeyword}
          selectedMajor={selectedMajor}
          setSelectedMajor={setSelectedMajor}
        />

        <StudentCounter totalStudents={totalStudents} />

        <StudentTable
          students={filteredStudents}
          onEdit={handleEditStudent}
          onDelete={handleDeleteStudent}
        />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <StudentManagement />
    </ThemeProvider>
  );
}
