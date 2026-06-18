/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

export default function StudentForm({ majors, editingStudent, onSubmit, onCancel }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [major, setMajor] = useState(majors[0]);

  const isEditing = Boolean(editingStudent);

  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setAge(editingStudent.age);
      setMajor(editingStudent.major);
    } else {
      setName("");
      setAge("");
      setMajor(majors[0]);
    }
  }, [editingStudent, majors]);

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "" || age === "" || major.trim() === "") {
      alert("Please enter full student information.");
      return;
    }

    if (Number(age) <= 0) {
      alert("Age must be greater than 0.");
      return;
    }

    onSubmit({
      id: editingStudent?.id,
      name: name.trim(),
      age: Number(age),
      major,
    });

    if (!isEditing) {
      setName("");
      setAge("");
      setMajor(majors[0]);
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? "Edit Student" : "Add Student"}</h2>

      <div className="form-grid">
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <input
          type="number"
          placeholder="Student Age"
          value={age}
          onChange={(event) => setAge(event.target.value)}
        />

        <select value={major} onChange={(event) => setMajor(event.target.value)}>
          {majors.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="primary-btn">
          {isEditing ? "Update Student" : "Add Student"}
        </button>

        {isEditing && (
          <button type="button" className="secondary-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
