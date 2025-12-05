import React, { useEffect, useState } from "react";

const ReminderPage = () => {
  const [nextReminder, setNextReminder] = useState("");
  const [subjects, setSubjects] = useState([]);
  const [isSending, setIsSending] = useState(false);

  // Load subjects from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("subjects")) || [];
    setSubjects(saved);
  }, []);

  // Calculate next reminder date (every 3 days)
  useEffect(() => {
    const today = new Date();
    const reminderDate = new Date(today);
    reminderDate.setDate(today.getDate() + 3);
    setNextReminder(reminderDate.toDateString());
  }, []);

  // Function to send email reminder via backend
  const handleSendReminder = async () => {
    if (subjects.length === 0) {
      alert("No subjects found in your planner to send reminders! 📚");
      return;
    }

    setIsSending(true);

    try {
      const email = "renuga@example.com"; // later replace with user email
      const res = await fetch("http://localhost:4000/api/set-reminder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, userSubjects: subjects }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("📩 Reminder email successfully sent! You'll get updates every 3 days.");
        console.log("Reminder Response:", data);
      } else {
        alert("❌ Failed to send reminder: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      console.error("Error sending reminder:", err);
      alert("⚠️ Server error while sending reminder!");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-800 py-16 px-10 flex justify-center">
      <div className="w-full max-w-4xl bg-white border border-gray-200 rounded-3xl shadow-md p-10">
        <h2 className="text-4xl font-bold mb-6 text-center text-indigo-600">
          Reminder Settings
        </h2>

        <div className="text-center mb-10">
          <p className="text-lg text-gray-700 mb-2">
            ⏰ Reminder Frequency:{" "}
            <span className="font-semibold text-indigo-500">Every 3 Days</span>
          </p>
          <p className="text-md text-gray-500">
            📅 Next Reminder Scheduled:{" "}
            <span className="font-medium">{nextReminder}</span>
          </p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 mb-10">
          <h3 className="text-2xl font-semibold text-gray-700 mb-4 text-center">
            🧾 Subjects to be Revised
          </h3>
          {subjects.length > 0 ? (
            <ul className="space-y-2 text-gray-700">
              {subjects.map((s) => (
                <li
                  key={s.id}
                  className="flex justify-between items-center bg-white border border-gray-200 rounded-xl p-3"
                >
                  <span className="font-medium">{s.name}</span>
                  <span className="text-sm text-gray-500">
                    {s.hours} hr • {s.difficulty}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-500 text-sm">
              No subjects added yet. Go back to the Planner page to add them!
            </p>
          )}
        </div>

        <div className="text-center">
          <button
            onClick={handleSendReminder}
            disabled={isSending}
            className={`${
              isSending
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-90"
            } text-white px-8 py-3 rounded-full font-semibold transition`}
          >
            {isSending ? "Sending..." : "Send Test Reminder 📩"}
          </button>
        </div>
      </div>
    </main>
  );
};

export default ReminderPage;
