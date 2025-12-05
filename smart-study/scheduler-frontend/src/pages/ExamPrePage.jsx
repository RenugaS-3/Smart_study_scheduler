import React, { useState } from "react";

const ExamPrepPage = () => {
  const [syllabus, setSyllabus] = useState("");
  const [schedule, setSchedule] = useState([]);
  const [resources, setResources] = useState([]);
  const [aiContent, setAiContent] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerate = async () => {
    if (!syllabus.trim()) return alert("Please enter your syllabus topics.");

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:4000/api/generate-schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ syllabus }),
      });

      if (!response.ok) throw new Error(`Error: ${response.status}`);
      const data = await response.json();

      setSchedule(data.schedule || []);
      setResources(data.resources || []);
      setAiContent(data.aiContent || []);
    } catch (err) {
      console.error(err);
      setError("Failed to generate schedule. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#fff",
        color: "#000",
        fontFamily: "Poppins, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      {/* Title */}
      <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "25px" }}>
        📚 Smart Study Planner
      </h1>

      {/* Input Box Section */}
      <div
        style={{
          width: "100%",
          maxWidth: "800px",
          backgroundColor: "#f5f5f5",
          borderRadius: "10px",
          padding: "25px",
        }}
      >
        <h2 style={{ fontSize: "1.2rem", marginBottom: "12px" }}>
          Enter Your Syllabus
        </h2>
        <textarea
          style={{
            width: "100%",
            border: "1px solid #ccc",
            borderRadius: "6px",
            padding: "12px",
            minHeight: "120px",
            fontSize: "1rem",
            color: "#000",
            backgroundColor: "#fff",
            resize: "none",
          }}
          value={syllabus}
          onChange={(e) => setSyllabus(e.target.value)}
          placeholder="Enter each topic on a new line..."
        />

        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            marginTop: "15px",
            width: "100%",
            background: "#000",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "12px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          {loading ? "Generating..." : "Generate Smart Schedule"}
        </button>

        {error && (
          <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
        )}
      </div>

      {/* Study Schedule */}
      {schedule.length > 0 && (
        <div
          style={{
            width: "100%",
            maxWidth: "800px",
            marginTop: "35px",
            borderRadius: "10px",
            backgroundColor: "#f5f5f5",
            padding: "20px",
          }}
        >
          <h2 style={{ fontWeight: "600", marginBottom: "10px" }}>
            🗓️ Optimized Study Schedule
          </h2>
          <ul style={{ lineHeight: "1.8", marginLeft: "20px" }}>
            {schedule.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* AI-Generated Content */}
      {aiContent.length > 0 && (
        <div
          style={{
            width: "100%",
            maxWidth: "800px",
            marginTop: "35px",
            backgroundColor: "#f5f5f5",
            borderRadius: "10px",
            padding: "20px",
          }}
        >
          <h2 style={{ fontWeight: "600" }}>🤖 AI Generated Study Notes</h2>
          {aiContent.map((c, i) => (
            <div
              key={i}
              style={{
                marginTop: "15px",
                borderTop: "1px solid #ccc",
                paddingTop: "10px",
              }}
            >
              <h3 style={{ fontWeight: "600" }}>{c.topic}</h3>
              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  fontFamily: "inherit",
                  marginTop: "8px",
                }}
              >
                {c.content}
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* Resources Section */}
      {resources.length > 0 && (
        <div
          style={{
            width: "100%",
            maxWidth: "800px",
            marginTop: "35px",
            backgroundColor: "#f5f5f5",
            borderRadius: "10px",
            padding: "20px",
          }}
        >
          <h2 style={{ fontWeight: "600" }}>🔗 Study Resources</h2>
          <ul style={{ listStyle: "none", padding: 0, marginTop: "10px" }}>
            {resources.map((r, i) => (
              <li
                key={i}
                style={{
                  marginBottom: "8px",
                  lineHeight: "1.5",
                }}
              >
                <a
                  href={r.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#000",
                    textDecoration: "underline",
                  }}
                >
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ExamPrepPage;