import express from "express";
import supabase from "../config/supabase.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("clients")
    .select("*");

  if (error) return res.status(500).json(error);

  res.json(data);
});

router.post("/", async (req, res) => {
  const { company_name, contact_person, email, revenue } = req.body;

  const { data, error } = await supabase
    .from("clients")
    .insert([
      { company_name, contact_person, email, revenue }
    ]);

  if (error) return res.status(500).json(error);

  res.json({ message: "Client Added", data });
});

export default router;