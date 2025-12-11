import express from "express";
import cors from "cors";
import { sendEmail } from "./sendEmail.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post("/api/send-email", async (req, res) => {
  const { to, subject, html } = req.body;

  if (!to || !subject || !html) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const result = await sendEmail({ to, subject, html });

    if (result.success) {
      res.status(200).json({ message: "Email sent successfully", data: result.data });
    } else {
      res.status(500).json({ error: "Failed to send email", details: result.error });
    }
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});