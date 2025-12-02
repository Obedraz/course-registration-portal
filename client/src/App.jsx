import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000"; // backend URL

function App() {
  const [form, setForm] = useState({
    usn: "",
    name: "",
    department: "",
    semester: "",
    email: "",
    phone: "",
    coursesInput: "",
  });

  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingList, setLoadingList] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchRegistrations = async () => {
    try {
      setLoadingList(true);
      const res = await axios.get(`${API_BASE_URL}/api/students`);
      setRegistrations(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !form.usn ||
      !form.name ||
      !form.department ||
      !form.semester ||
      !form.email ||
      !form.phone ||
      !form.coursesInput
    ) {
      setError("Please fill all fields.");
      return;
    }

    const courseArray = form.coursesInput
      .split(",")
      .map((c) => c.trim())
      .filter(Boolean);

    try {
      setLoading(true);
      const res = await axios.post(`${API_BASE_URL}/api/students`, {
        usn: form.usn,
        name: form.name,
        department: form.department,
        semester: Number(form.semester),
        email: form.email,
        phone: form.phone,
        courses: courseArray,
      });

      setSuccess("Registration added!");
      setRegistrations([res.data, ...registrations]);

      setForm({
        usn: "",
        name: "",
        department: "",
        semester: "",
        email: "",
        phone: "",
        coursesInput: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
  style={{
    padding: "40px",
    fontFamily: "sans-serif",
    backgroundColor: "#000000", 
    minHeight: "100vh",
    color: "white"
  }}
>

      <h1>Course Registration Portal</h1>
      <p>Register students and view list below</p>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "10px",
          maxWidth: "500px",
          marginBottom: "40px",
          background: "hsla(0, 11%, 95%, 1.00)",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
        }}
      >
        <input
          name="usn"
          placeholder="USN"
          value={form.usn}
          onChange={handleChange}
        />
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <select name="department" value={form.department} onChange={handleChange}>
          <option value="">Select Department</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="ISE">ISE</option>
          <option value="MECH">MECH</option>
          <option value="CIVIL">CIVIL</option>
        </select>

        <select name="semester" value={form.semester} onChange={handleChange}>
          <option value="">Select Semester</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <textarea
          name="coursesInput"
          placeholder="Courses (comma separated)"
          value={form.coursesInput}
          onChange={handleChange}
        ></textarea>

        {error && <p style={{ color: "red" }}>{error}</p>}
        {success && <p style={{ color: "green" }}>{success}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Registration"}
        </button>
      </form>

      {/* Student List */}
      <h2>Registered Students</h2>
      {loadingList && <p>Loading...</p>}
      {registrations.map((reg) => (
        <div
          key={reg._id}
          style={{
            background: "#070000ff",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "6px",
          }}
        >
          <strong>
            {reg.usn} - {reg.name}
          </strong>
          <p>
            {reg.department} | Sem {reg.semester}
          </p>
          <p>{reg.email} | {reg.phone}</p>
          <p>
            Courses: <b>{reg.courses.join(", ")}</b>
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
