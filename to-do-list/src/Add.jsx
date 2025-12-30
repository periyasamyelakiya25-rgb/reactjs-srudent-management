import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function Add({ students, setStudents }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");

  const handleAdd = () => {
    const newStudent = {
      id: students.length > 0 ? students.length - 1 : 1,
      name,
      roll,
      department,
      year,
    };

    setStudents([...students, newStudent]);
    navigate("/");
  };

  return (
    <>
      <div className="container mt-3">
        <h2 className="text-center">Add Info</h2>
        <div className="form-group m-3">
          <label>Name</label>
          <input
            className="form-control"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group m-3">
          <label>Roll Number</label>
          <input
            className="form-control"
            type="text"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
          />
        </div>

        <div className="form-group m-3">
          <label>Department</label>
          <input
            className="form-control"
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
        </div>

        <div className="form-group m-3">
          <label>Year</label>
          <input
            className="form-control"
            type="text"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
        </div>

        <button className="btn btn-success mx-3" onClick={handleAdd}>
          Submit
        </button>
        <Link to="/" className="btn btn-danger">
          Cancel
        </Link>
      </div>
    </>
  );
}
export default Add;
