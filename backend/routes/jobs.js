import express from "express";
import db from "../config/db.js";

const router = express.Router();

router.get("/", (req, res) => {
  db.query("SELECT * FROM jobs", (err, data) => {
    if (err) return res.json(err);
    res.json(data);
  });
});

router.post("/", (req, res) => {
  const { title, status, open_positions } = req.body;

  db.query(
    "INSERT INTO jobs (title,status,open_positions) VALUES (?,?,?)",
    [title, status, open_positions],
    (err) => {
      if (err) return res.json(err);
      res.json("Job Created");
    }
  );
});

export default router;