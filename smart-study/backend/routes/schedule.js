const express = require("express");
const router = express.Router();
const axios = require("axios");
const nodemailer =require("nodemailer");
const cron =require("node-cron");


//conects to your ai-engine
router.post("/generate-schedule", async (req, res) => {
  try {
    const { syllabus } = req.body;
    const prompt = `
      Based on the following syllabus, generate a JSON object with three keys: "schedule", "resources", and "aiContent".
      - "schedule": An array of strings, where each string is a schedule item.
      - "resources": An array of objects, where each object has "title" and "link" keys.
      - "aiContent": An array of objects, where each object has "topic" and "content" keys.

      Syllabus:
      ${syllabus}
    `;
    const flaskRes = await axios.post(
      "http://127.0.0.1:5000/generate-schedule",
      { message: prompt }
    );
    res.json(flaskRes.data);
  } catch (err) {
    console.error("Flask Error:", err.message);
    res.status(500).json({ error: "Flask backend error" });
  }
});


//reminder page
// Temporary storage for reminders (you can later connect this to MongoDB)
let userEmail = "";
let subjects = [];

// Route to store user reminder preferences
router.post("/set-reminder", (req, res) => {
  const { email, userSubjects } = req.body;

  if (!email || !userSubjects || userSubjects.length === 0) {
    return res.status(400).json({ message: "Missing email or subjects" });
  }

  userEmail = email;
  subjects = userSubjects;

  console.log("✅ Reminder setup received for:", userEmail);
  res.json({ message: "Reminder setup successfully!" });
});

// Function to send reminder email
async function sendReminderEmail() {
  if (!userEmail || subjects.length === 0) {
    console.log("⚠️ No reminder data available to send.");
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "yourmail@gmail.com", // 🔒 Replace with your Gmail
      pass: "your-app-password",  // 🔒 Use Gmail App Password, not your login password
    },
  });

  const subjectList = subjects
    .map((s) => `• ${s.name} (${s.difficulty}) - ${s.hours} hr(s)`)
    .join("<br>");

  const mailOptions = {
    from: "Smart Study Scheduler <yourmail@gmail.com>",
    to: userEmail,
    subject: "⏰ Study Reminder - Time to Revise!",
    html: `
      <h2>Hey Learner 👋</h2>
      <p>It's time to revise your topics! Here's your current study list:</p>
      <p>${subjectList}</p>
      <p>Keep learning smartly,<br>💡 Smart Study Scheduler</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("✅ Reminder email sent successfully to:", userEmail);
  } catch (error) {
    console.error("❌ Error sending email:", error);
  }
}

// Schedule reminder every 3 days at 9 AM
cron.schedule("0 9 */3 * *", () => {
  console.log("📅 Running reminder scheduler...");
  sendReminderEmail();
});

// Optional: Manual test route
router.get("/test-reminder", (req, res) => {
  sendReminderEmail();
  res.json({ message: "Reminder sent manually (test mode)" });
});



module.exports = router;
