/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useMemo, useReducer, useState } from "react";

const STORAGE_KEY = "students";

export const majors = [
  "Information Technology",
  "Business Administration",
  "Marketing",
  "Software Engineering",
];

const initialStudents = [
  {
    id: 1,
    name: "Nguyen Van An",
    age: 20,
    major: "Information Technology",
  },
  {
    id: 2,
    name: "Tran Thi Binh",
    age: 21,
    major: "Business Administration",
  },
  {
    id: 3,
    name: "Le Minh Quan",
    age: 22,
    major: "Marketing",
  },
  {
    id: 4,
    name: "Pham Hoang Nam",
    age: 20,
    major: "Software Engineering",
  },
];

function studentReducer(state, action) {
  switch (action.type) {
    case "SET_STUDENTS":
      return action.payload;

    case "ADD_STUDENT":
      return [...state, action.payload];

    case "UPDATE_STUDENT":
      return state.map((student) =>
        student.id === action.payload.id ? action.payload : student
      );

    case "DELETE_STUDENT":
      return state.filter((student) => student.id !== action.payload);

    default:
      return state;
  }
}

export default function useStudents() {
  const [students, dispatch] = useReducer(studentReducer, initialStudents);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedMajor, setSelectedMajor] = useState("All Majors");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedStudents = localStorage.getItem(STORAGE_KEY);

    if (savedStudents) {
      dispatch({
        type: "SET_STUDENTS",
        payload: JSON.parse(savedStudents),
      });
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }
  }, [students, isLoaded]);

  const addStudent = useCallback((student) => {
    const newStudent = {
      ...student,
      id: Date.now(),
    };

    dispatch({
      type: "ADD_STUDENT",
      payload: newStudent,
    });
  }, []);

  const updateStudent = useCallback((student) => {
    dispatch({
      type: "UPDATE_STUDENT",
      payload: student,
    });
  }, []);

  const deleteStudent = useCallback((id) => {
    dispatch({
      type: "DELETE_STUDENT",
      payload: id,
    });
  }, []);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const isMatchedName = student.name
        .toLowerCase()
        .includes(searchKeyword.toLowerCase());

      const isMatchedMajor =
        selectedMajor === "All Majors" || student.major === selectedMajor;

      return isMatchedName && isMatchedMajor;
    });
  }, [students, searchKeyword, selectedMajor]);

  const totalStudents = useMemo(() => {
    return filteredStudents.length;
  }, [filteredStudents]);

  return {
    students,
    filteredStudents,
    totalStudents,
    searchKeyword,
    setSearchKeyword,
    selectedMajor,
    setSelectedMajor,
    addStudent,
    updateStudent,
    deleteStudent,
  };
}
