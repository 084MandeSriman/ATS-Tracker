import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import supabase from "../config/supabase.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const { data, error } = await supabase
    .from("users")
    .insert([
      { name, email, password: hashedPassword, role }
    ]);

  if (error) return res.status(500).json(error);

  res.json({ message: "User Registered", data });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error || !data) return res.status(404).json("User not found");

  const validPassword = await bcrypt.compare(password, data.password);

  if (!validPassword) return res.status(400).json("Wrong Password");

  const token = jwt.sign({ id: data.id }, "secretkey");

  res.json({ token });
});

export default router;