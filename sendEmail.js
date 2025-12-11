// sendEmail.js
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config(); // loads .env

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async ({ to, subject, html }) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "RentHub <support@jitus.app>", // ✅ must be your verified domain
      to: [to],
      subject,
      html,
    });

    if (error) {
      console.error("Email error:", error);
      return { success: false, error };
    }

    console.log("Email sent:", data);
    return { success: true, data };
  } catch (err) {
    console.error("Caught error:", err);
    return { success: false, error: err };
  }
};
