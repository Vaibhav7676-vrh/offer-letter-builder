import express from "express";
import pool from "../db.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Create candidate
// Create candidate
router.post("/", auth, async (req, res) => {
  try {
    const {
      full_name,
      email,
      phone,
      designation,
      department,
      source,
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO candidates
      (full_name, email, phone, designation, department, source)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        full_name,
        email,
        phone,
        designation,
        department,
        source,
      ]
    );

    res.status(201).json({
      message: "Candidate created successfully",
      candidateId: result.insertId,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get all candidates
router.get("/", auth, async (req, res) => {
  try {
    const [candidates] = await pool.query(
      "SELECT * FROM candidates ORDER BY created_at DESC"
    );

    res.json(candidates);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Update candidate
router.put("/:id", auth, async (req, res) => {
  try {
    const {
      full_name,
      email,
      phone,
      designation,
      department,
      source
    } = req.body;

    const { id } = req.params;

    await pool.query(
      `UPDATE candidates
       SET full_name = ?,
           email = ?,
           phone = ?,
           designation = ?,
           department = ?,
           source = ?
       WHERE id = ?`,
      [
        full_name,
        email,
        phone,
        designation,
        department,
        source,
        id
      ]
    );

    res.json({
      message: "Candidate updated successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Delete candidate
router.delete("/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM candidates WHERE id = ?",
      [id]
    );

    res.json({
      message: "Candidate deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

export default router;