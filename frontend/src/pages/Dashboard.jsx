import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    candidates: 0,
    jobs: 0,
    clients: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      const c = await axios.get("http://localhost:5000/api/candidates");
      const j = await axios.get("http://localhost:5000/api/jobs");
      const cl = await axios.get("http://localhost:5000/api/clients");

      setStats({
        candidates: c.data.length,
        jobs: j.data.length,
        clients: cl.data.length
      });
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <h3>Total Candidates: {stats.candidates}</h3>
      <h3>Total Jobs: {stats.jobs}</h3>
      <h3>Total Clients: {stats.clients}</h3>
    </div>
  );
}