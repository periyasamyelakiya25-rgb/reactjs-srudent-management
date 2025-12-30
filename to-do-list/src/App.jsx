import "./styles.css";
import data from "./db.json";
import Edit from "./Edit";
import Home from "./Home";
import Add from "./Add";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
export default function App() {
  const [students, setStudents] = useState(data.students);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home students={students} setStudents={setStudents} />}
        />
        <Route
          path="/edit/:id"
          element={<Edit students={students} setStudents={setStudents} />}
        />

        <Route
          path="/add"
          element={<Add students={students} setStudents={setStudents} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
