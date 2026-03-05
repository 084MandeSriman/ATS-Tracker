import express from "express";
import supabase from "../config/supabase.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("jobs")
    .select("*");

  if (error) return res.status(500).json(error);

  res.json(data);
});

router.post("/", async (req, res) => {
  const { title, status, open_positions } = req.body;

  const { data, error } = await supabase
    .from("jobs")
    .insert([
      { title, status, open_positions }
    ]);

  if (error) return res.status(500).json(error);

  res.json({ message: "Job Created", data });
});

export default router;