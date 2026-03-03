import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.query("SELECT * FROM candidates", (err, data) => {
    if (err) return res.json(err);
    res.json(data);
  });
});

router.post("/", (req, res) => {
  const { name, email, phone, experience, skills, source, stage, job_id } =
    req.body;

  db.query(
    "INSERT INTO candidates (name,email,phone,experience,skills,source,stage,job_id) VALUES (?,?,?,?,?,?,?,?)",
    [name, email, phone, experience, skills, source, stage, job_id],
    (err) => {
      if (err) return res.json(err);
      res.json("Candidate Added");
    }
  );
});

export default router;