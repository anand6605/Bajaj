import React, { useState } from "react";
import "../styles/InputForm.css";

const InputForm = ({ onSubmit, isLoading }) => {
  const [input, setText] = useState("");
  const [format, setFormat] = useState("comma");

  const sample = "A->B, A->C, B->D, C->E, E->F, X->Y, Y->Z, Z->X, P->Q, Q->R";

  const parseInput = (text, fmt) => {
    let data = [];
    if (fmt === "comma") {
      data = text.split(",").map(s => s.trim()).filter(s => s);
    } else if (fmt === "newline") {
      data = text.split("\n").map(s => s.trim()).filter(s => s);
    } else if (fmt === "json") {
      try {
        data = JSON.parse(text);
        if (!Array.isArray(data)) data = [];
      } catch {
        data = [];
      }
    }
    return data;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = parseInput(input, format);
    if (data.length === 0) {
      alert("Please enter some data");
      return;
    }
    onSubmit(data);
  };

  return (
    <div className="form-box">
      <h2>Input Data</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Format:</label>
          <select value={format} onChange={(e) => setFormat(e.target.value)} disabled={isLoading}>
            <option value="comma">Comma-separated</option>
            <option value="newline">Line by line</option>
            <option value="json">JSON array</option>
          </select>
        </div>

        <div className="form-group">
          <label>Nodes (format: A->B):</label>
          <textarea
            value={input}
            onChange={(e) => setText(e.target.value)}
            disabled={isLoading}
            placeholder="Enter node connections..."
            rows="10"
          />
        </div>

        <div className="button-group">
          <button type="submit" disabled={isLoading} className="btn-primary">
            {isLoading ? "Processing..." : "Process"}
          </button>
          <button type="button" onClick={() => setText(sample)} disabled={isLoading} className="btn-secondary">
            Sample
          </button>
          <button type="button" onClick={() => setText("")} disabled={isLoading} className="btn-secondary">
            Clear
          </button>
        </div>

        <div className="info">
          <p><strong>Format examples:</strong></p>
          <ul>
            <li>Comma: A->B, C->D, E->F</li>
            <li>Lines: A->B (new line) C->D</li>
            <li>JSON: ["A->B", "C->D"]</li>
          </ul>
        </div>
      </form>
    </div>
  );
};

export default InputForm;
