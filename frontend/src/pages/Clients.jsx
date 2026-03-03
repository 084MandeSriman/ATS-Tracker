import { useEffect, useState } from "react";
import axios from "axios";
import React from "react";

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    revenue: ""
  });

  const fetchClients = async () => {
    const res = await axios.get("http://localhost:5000/api/clients");
    setClients(res.data);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/clients", form);
    fetchClients();
  };

  return (
    <div>
      <h1>Clients</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Company" onChange={e => setForm({...form, company_name:e.target.value})} />
        <input placeholder="Contact Person" onChange={e => setForm({...form, contact_person:e.target.value})} />
        <input placeholder="Email" onChange={e => setForm({...form, email:e.target.value})} />
        <input placeholder="Revenue" onChange={e => setForm({...form, revenue:e.target.value})} />
        <button type="submit">Add Client</button>
      </form>

      <hr />

      {clients.map(c => (
        <div key={c.id}>
          {c.company_name} - ₹{c.revenue}
        </div>
      ))}
    </div>
  );
}