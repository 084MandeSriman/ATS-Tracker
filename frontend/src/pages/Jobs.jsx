import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    title: "",
    status: "Open",
    open_positions: ""
  });

  const fetchJobs = async () => {
    const res = await axios.get("http://localhost:5000/api/jobs");
    setJobs(res.data);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/jobs", form);
    fetchJobs();
  };

  return (
    <div>
      <h1>Jobs</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Job Title" onChange={e => setForm({...form, title:e.target.value})} />
        <input placeholder="Open Positions" onChange={e => setForm({...form, open_positions:e.target.value})} />
        <button type="submit">Create Job</button>
      </form>

      <hr />

      {jobs.map(j => (
        <div key={j.id}>
          {j.title} - {j.status}
        </div>
      ))}
    </div>
  );
}