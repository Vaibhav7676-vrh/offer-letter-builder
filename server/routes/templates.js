import express from "express";
import pool from "../db.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Create template
router.post("/", auth, async (req, res) => {
  try {
    const { name, body_html, placeholders_json } = req.body;

    const [existing] = await pool.query(
      "SELECT id FROM templates WHERE name = ? AND is_active = TRUE",
      [name]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        message: "Template name already exists",
      });
    }

    const [result] = await pool.query(
      `INSERT INTO templates
       (name, body_html, placeholders_json, created_by)
       VALUES (?, ?, ?, ?)`,
      [
        name,
        body_html,
        JSON.stringify(placeholders_json || []),
        req.user.id,
      ]
    );

    res.status(201).json({
      message: "Template created successfully",
      templateId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all templates
router.get("/", auth, async (req, res) => {
  try {
    const [templates] = await pool.query(
      "SELECT * FROM templates WHERE is_active = TRUE ORDER BY created_at DESC"
    );

    res.json(templates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update template
router.put("/:id", auth, async (req, res) => {
  try {
    const { name, body_html, placeholders_json } = req.body;
    const { id } = req.params;

    await pool.query(
      `UPDATE templates
       SET name = ?,
           body_html = ?,
           placeholders_json = ?,
           version = version + 1
       WHERE id = ?`,
      [
        name,
        body_html,
        JSON.stringify(placeholders_json || []),
        id,
      ]
    );

    res.json({ message: "Template updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Soft delete template
router.delete("/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "UPDATE templates SET is_active = FALSE WHERE id = ?",
      [id]
    );

    res.json({ message: "Template deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;