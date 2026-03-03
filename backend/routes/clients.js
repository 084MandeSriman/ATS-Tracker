import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.query("SELECT * FROM clients", (err, data) => {
    if (err) return res.json(err);
    res.json(data);
  });
});

router.post("/", (req, res) => {
  const { company_name, contact_person, email, revenue } = req.body;

  db.query(
    "INSERT INTO clients (company_name,contact_person,email,revenue) VALUES (?,?,?,?)",
    [company_name, contact_person, email, revenue],
    (err) => {
      if (err) return res.json(err);
      res.json("Client Added");
    }
  );
});

export default router;