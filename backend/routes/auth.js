import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
    [name, email, hashedPassword, role],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("User Registered");
    }
  );
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, data) => {
    if (err) return res.status(500).json(err);
    if (data.length === 0) return res.status(404).json("User not found");

    const validPassword = await bcrypt.compare(password, data[0].password);

    if (!validPassword) return res.status(400).json("Wrong Password");

    const token = jwt.sign({ id: data[0].id }, "secretkey");

    res.json({ token });
  });
});

export default router;