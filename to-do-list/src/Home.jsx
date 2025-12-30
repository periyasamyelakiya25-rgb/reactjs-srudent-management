import { Link } from "react-router-dom";

function Home({ students, setStudents }) {
  const handleDelete = (id) => {
    const newStudents = students.filter((item) => item.id !== id);
    setStudents(newStudents);
  };

  return (
    <>
      {students.map((item) => (
        <div
          key={item.id}
          className="d-flex justify-content-center"
          style={{ backgroundColor: "cyan" }}
        >
          <div className=" form-control m-2 bg-info w-50">
            <p>
              <strong>Name : {item.name}</strong>
            </p>
            <p>
              <strong>Roll Number : {item.roll}</strong>
            </p>
            <p>
              <strong>Department : {item.department}</strong>
            </p>
            <p>
              <strong>Year : {item.year}</strong>
            </p>

            <Link to={`/edit/${item.id}`} className="btn btn-warning">
              Edit
            </Link>

            <button
              onClick={() => {
                handleDelete(item.id);
              }}
              className=" btn btn-danger mx-5 "
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      <Link
        to="/add"
        className="btn btn-success  mt-2 mx-2 position-fixed top-0 start-0"
      >
        Add New
      </Link>
    </>
  );
}

export default Home;
