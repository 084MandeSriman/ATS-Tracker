import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";

export default function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    skills: "",
    source: "",
    stage: "Applied",
    job_id: ""
  });

  const fetchCandidates = async () => {
    const res = await axios.get("http://localhost:5000/api/candidates");
    setCandidates(res.data);
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/candidates", form);
    fetchCandidates();
  };

  return (
    <div>
      <h1>Candidates</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Name" onChange={e => setForm({...form, name:e.target.value})} />
        <input placeholder="Email" onChange={e => setForm({...form, email:e.target.value})} />
        <input placeholder="Phone" onChange={e => setForm({...form, phone:e.target.value})} />
        <input placeholder="Experience" onChange={e => setForm({...form, experience:e.target.value})} />
        <input placeholder="Skills" onChange={e => setForm({...form, skills:e.target.value})} />
        <input placeholder="Source" onChange={e => setForm({...form, source:e.target.value})} />
        <button type="submit">Add Candidate</button>
      </form>

      <hr />

      {candidates.map(c => (
        <div key={c.id}>
          {c.name} - {c.stage}
        </div>
      ))}
    </div>
  );
}