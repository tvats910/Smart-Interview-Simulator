import { useState } from "react";
import "./VoiceAnalysis.css";

export default function VoiceAnalysis() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) {
      alert("Please upload audio file");
      return;
    }

    setLoading(true);
    setResult(null);

    const formData = new FormData();
    formData.append("audio", file);

    try {
      const res = await fetch(
        "https://frankable-unruly-alexa.ngrok-free.dev/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Error analyzing audio");
    }

    setLoading(false);
  };

  // 📥 Download PDF
  const handleDownload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("audio", file);

    const res = await fetch(
      "https://frankable-unruly-alexa.ngrok-free.dev/analyze",
      {
        method: "POST",
        body: formData,
      }
    );

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Voice_Report.pdf";
    a.click();
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={{ marginBottom: "25px" }}>🎤 Voice Analysis</h1>

        {/* Upload */}
        <div style={styles.uploadBox}>
          <label
            style={styles.uploadLabel}
            onMouseEnter={(e) => (e.target.style.background = "#e8ebff")}
            onMouseLeave={(e) => (e.target.style.background = "#f4f6fb")}
          >
            📂 Choose Audio File
            <input
              type="file"
              accept=".mp3,.wav,.m4a"
              onChange={(e) => setFile(e.target.files[0])}
              style={{ display: "none" }}
            />
          </label>

          {!file && !loading && !result && (
            <p style={{ color: "#777" }}>
              Upload your audio to analyze confidence, clarity & speaking style 🎯
            </p>
          )}

          {file && <p style={styles.fileName}>📁 {file.name}</p>}

          {/* Audio Preview */}
          {file && (
            <audio controls style={{ width: "100%", marginTop: "10px" }}>
              <source src={URL.createObjectURL(file)} />
            </audio>
          )}

          <button
            onClick={handleUpload}
            disabled={loading}
            style={{
              ...styles.button,
              background: loading ? "#aaa" : "#6a5acd",
              cursor: loading ? "not-allowed" : "pointer",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
            }}
          >
            {loading ? "Processing..." : "🚀 Analyze Now"}
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div style={styles.loadingBox}>
            <div className="spinner"></div>

            <h3>🤖 AI is analyzing your voice...</h3>

            <p style={{ color: "#666" }}>
              Checking clarity, confidence, fillers and pauses
            </p>

            <p style={{ fontSize: "14px", color: "#888" }}>
              ⏳ This usually takes 5–10 seconds
            </p>

            <p style={{ fontSize: "13px", color: "#999" }}>
              Please don’t refresh the page
            </p>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="result-card">
            <h2>📊 Analysis Result</h2>

            <div className="result-grid">
              <div className="metric-box">
                <h3>🗣 WPM</h3>
                <p>{result.wpm}</p>
              </div>

              <div className="metric-box">
                <h3>⚠️ Fillers</h3>
                <p>{result.fillers}</p>
              </div>

              <div className="metric-box">
                <h3>⏸ Pauses</h3>
                <p>{result.pauses}</p>
              </div>
            </div>

            {/* Transcript */}
            <div className="section-card">
              <h3>📝 Transcript</h3>
              <div className="transcript-box">
                {result.transcript}
              </div>
            </div>

            {/* Evaluation */}
            <div className="section-card">
              <h3>💡 Evaluation</h3>
              <ul className="evaluation-list">
                {result.evaluation
                  ?.split(/\d+\)/)
                  .filter((item) => item.trim() !== "")
                  .map((point, index) => (
                    <li key={index}>{point.trim()}</li>
                  ))}
              </ul>
            </div>

            {/* Download */}
            <button className="download-btn" onClick={handleDownload}>
              📥 Download Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* Inline styles */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "60px 20px",
  },

  card: {
    background: "white",
    padding: "40px 30px",
    borderRadius: "16px",
    width: "100%",
    maxWidth: "900px",
    textAlign: "center",
  },

  uploadBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
    marginBottom: "30px",
  },

  uploadLabel: {
    padding: "16px 30px",
    borderRadius: "12px",
    background: "#f4f6fb",
    border: "2px dashed #6a5acd",
    cursor: "pointer",
    fontWeight: "bold",
    color: "#6a5acd",
    transition: "0.3s",
    width: "260px",
  },

  fileName: {
    color: "#555",
    fontSize: "14px",
  },

  button: {
    padding: "12px 30px",
    borderRadius: "10px",
    border: "none",
    color: "white",
    fontWeight: "bold",
    fontSize: "16px",
    transition: "0.2s",
  },

  loadingBox: {
    marginTop: "30px",
    padding: "25px",
    borderRadius: "12px",
    background: "#f4f6fb",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
  },
};