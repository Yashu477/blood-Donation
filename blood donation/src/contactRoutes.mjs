import { Router } from "express";
import { pool } from "../db.mjs";

export const router = Router();

router.post("/contact", async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const contact = String(req.body?.contact ?? "").trim();
  const subject = String(req.body?.subject ?? "General Enquiry").trim();
  const message = String(req.body?.message ?? "").trim();

  if (!name || !contact || !message) {
    return res.status(422).json({
      success: false,
      message: "Name, contact, and message are required."
    });
  }

  try {
    await pool.execute(
      "INSERT INTO contact_messages (name, contact, subject, message) VALUES (?, ?, ?, ?)",
      [name, contact, subject, message]
    );

    return res.json({ success: true, message: "Contact message saved." });
  } catch {
    return res.status(500).json({ success: false, message: "Failed to save message." });
  }
});

router.get("/contacts", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, contact, subject, message, created_at FROM contact_messages ORDER BY id DESC"
    );
    return res.json({ success: true, data: rows });
  } catch {
    return res.status(500).json({ success: false, message: "Failed to fetch messages." });
  }
});
