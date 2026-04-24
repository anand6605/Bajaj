import React, { useState } from "react";
import InputForm from "./components/InputForm";
import ResponseDisplay from "./components/ResponseDisplay";
import { callBFHLEndpoint } from "./api";
import "./App.css";

function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (data) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const result = await callBFHLEndpoint(data);
      setResponse(result);
    } catch (err) {
      setError(err.message || "Failed to process request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Tree Data Analyzer</h1>
        <p>Process and visualize hierarchical node structures</p>
      </header>

      <main className="main">
        <div className="container">
          <InputForm onSubmit={handleSubmit} isLoading={loading} />
          <ResponseDisplay
            response={response}
            loading={loading}
            error={error}
          />
        </div>
      </main>

      <footer className="footer">
        <p>&copy; 2025 Data Processing Tool</p>
      </footer>
    </div>
  );
}

export default App;
