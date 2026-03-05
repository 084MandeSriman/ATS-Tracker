import express from "express";
import supabase from "../config/supabase.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("candidates")
    .select("*");

  if (error) return res.status(500).json(error);

  res.json(data);
});

router.post("/", async (req, res) => {
  const { name, email, phone, experience, skills, source, stage, job_id } =
    req.body;

  const { data, error } = await supabase
    .from("candidates")
    .insert([
      { name, email, phone, experience, skills, source, stage, job_id }
    ]);

  if (error) return res.status(500).json(error);

  res.json({ message: "Candidate Added", data });
});

export default router;