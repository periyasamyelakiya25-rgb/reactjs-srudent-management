import { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

function Edit({ students, setStudents }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    const studentToEdit = students.find((s) => s.id === parseInt(id));
    if (studentToEdit) {
      setName(studentToEdit.name);
      setRoll(studentToEdit.roll);
      setDepartment(studentToEdit.department);
      setYear(studentToEdit.year);
    }
  }, [students, id]);

  const handleSubmit = () => {
    const updatedStudents = students.map((s) =>
      s.id === parseInt(id) ? { ...s, name, roll, department, year } : s
    );

    setStudents(updatedStudents);
    navigate("/");
  };

  return (
    <>
      <div className="container mt-3">
        <h2 className="text-center">Edit info</h2>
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

        <button className="btn btn-success mx-3" onClick={handleSubmit}>
          Submit
        </button>
        <Link to="/" className="btn btn-danger">
          Cancel
        </Link>
      </div>
    </>
  );
}

export default Edit;
