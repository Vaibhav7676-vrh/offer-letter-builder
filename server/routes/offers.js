import express from "express";
import pool from "../db.js";
import auth from "../middleware/auth.js";
import { generatePdf } from "../pdf.js";


const router = express.Router();

// Generate offer letter
router.post("/generate", auth, async (req, res) => {
  try {
    const { template_id, candidate_id } = req.body;

    // Fetch template
    const [templates] = await pool.query(
      "SELECT * FROM templates WHERE id = ?",
      [template_id]
    );

    if (templates.length === 0) {
      return res.status(404).json({
        message: "Template not found"
      });
    }

    // Fetch candidate
    const [candidates] = await pool.query(
      "SELECT * FROM candidates WHERE id = ?",
      [candidate_id]
    );

    if (candidates.length === 0) {
      return res.status(404).json({
        message: "Candidate not found"
      });
    }

    const template = templates[0];
    const candidate = candidates[0];

    let generatedHtml = template.body_html;

    // Replace placeholders
    generatedHtml = generatedHtml.replace(
      /{{candidate_name}}/g,
      candidate.full_name
    );

    generatedHtml = generatedHtml.replace(
      /{{designation}}/g,
      candidate.designation || ""
    );

    generatedHtml = generatedHtml.replace(
      /{{department}}/g,
      candidate.department || ""
    );

    generatedHtml = generatedHtml.replace(
  /{{salary}}/g,
  "1200000"
);

generatedHtml = generatedHtml.replace(
  /{{joining_date}}/g,
  "2026-06-01"
);

    // Save generated offer
    const [result] = await pool.query(
  `INSERT INTO offers
   (
     candidate_id,
     template_id,
     salary,
     joining_date,
     generated_html
   )
   VALUES (?, ?, ?, ?, ?)`,
  [
    candidate_id,
    template_id,
    1200000.00,
    "2026-06-01",
    generatedHtml
  ]
);

    res.status(201).json({
      message: "Offer generated successfully",
      offerId: result.insertId,
      generated_html: generatedHtml
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get all offers
router.get("/", auth, async (req, res) => {
  try {
    const [offers] = await pool.query(
      `SELECT
         o.*,
         c.full_name AS candidate_name,
         t.name AS template_name
       FROM offers o
       JOIN candidates c ON o.candidate_id = c.id
       JOIN templates t ON o.template_id = t.id
       ORDER BY o.created_at DESC`
    );

    res.json(offers);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

   router.get("/:id/pdf" ,auth , async (req, res) => {
  try {
    const { id } = req.params;

    const [offers] = await pool.query(
      "SELECT * FROM offers WHERE id = ?",
      [id]
    );

    if (offers.length === 0) {
      return res.status(404).json({
        message: "Offer not found"
      });
    }

    const offer = offers[0];

    const pdfBuffer = await generatePdf(offer.generated_html);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=offer-${id}.pdf`
    });

    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Update offer status
router.put("/:id/status", auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "Draft",
      "Sent",
      "Accepted",
      "Rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status"
      });
    }

    await pool.query(
      "UPDATE offers SET status = ? WHERE id = ?",
      [status, id]
    );

    res.json({
      message: "Offer status updated successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

export default router;