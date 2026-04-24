import React, { useState } from "react";
import "../styles/ResponseDisplay.css";

const ResponseDisplay = ({ response, loading, error }) => {
  const [expandedTrees, setExpandedTrees] = useState(new Set());

  if (loading) {
    return (
      <div className="response-container">
        <div className="loading">
          <p>Processing your data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="response-container">
        <div className="error-message">
          <h3>Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!response) {
    return null;
  }

  const toggleTree = (index) => {
    const newExpanded = new Set(expandedTrees);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedTrees(newExpanded);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(response, null, 2));
    alert("Response copied to clipboard!");
  };

  const TreeViewer = ({ tree, expanded, onToggle, index }) => {
    const renderNode = (node, nodeKey, level) => {
      const isEmpty = Object.keys(node).length === 0;

      return (
        <div key={nodeKey} className="tree-node">
          <div className="node-label" style={{ marginLeft: `${level * 20}px` }}>
            <span className="node-name">{nodeKey}</span>
            {!isEmpty && (
              <span className="node-children-count">
                ({Object.keys(node).length})
              </span>
            )}
          </div>
          {!isEmpty && (
            <div className="node-children">
              {Object.entries(node).map(([childKey, childNode]) =>
                renderNode(childNode, childKey, level + 1)
              )}
            </div>
          )}
        </div>
      );
    };

    const rootKey = Object.keys(tree)[0];
    if (!rootKey) return null;

    return (
      <div className="tree-container">
        <button
          className="tree-toggle"
          onClick={() => onToggle(index)}
        >
          {expanded ? "▼" : "▶"} {rootKey}
        </button>
        {expanded && (
          <div className="tree-content">
            {renderNode(tree[rootKey], rootKey, 0)}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="response-container">
      <div className="response-card">
        <div className="card-header">
          <h2>Analysis Results</h2>
          <button className="btn-copy" onClick={copyToClipboard}>
            📋 Copy Response
          </button>
        </div>

        {/* Identity Section */}
        <div className="identity-section">
          <h3>Identity Information</h3>
          <div className="identity-grid">
            <div>
              <strong>User ID:</strong> {response.user_id}
            </div>
            <div>
              <strong>Email:</strong> {response.email_id}
            </div>
            <div>
              <strong>Roll Number:</strong> {response.college_roll_number}
            </div>
          </div>
        </div>

        {/* Summary Section */}
        <div className="summary-section">
          <h3>Summary</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="label">Total Trees</span>
              <span className="value">{response.summary.total_trees}</span>
            </div>
            <div className="summary-item">
              <span className="label">Total Cycles</span>
              <span className="value">{response.summary.total_cycles}</span>
            </div>
            <div className="summary-item">
              <span className="label">Largest Tree Root</span>
              <span className="value">
                {response.summary.largest_tree_root || "N/A"}
              </span>
            </div>
          </div>
        </div>

        {/* Hierarchies Section */}
        {response.hierarchies && response.hierarchies.length > 0 && (
          <div className="hierarchies-section">
            <h3>Tree Hierarchies ({response.hierarchies.length})</h3>
            <div className="hierarchies-list">
              {response.hierarchies.map((hierarchy, index) => (
                <div key={index} className="hierarchy-item">
                  <div className="hierarchy-header">
                    <span className="root-label">Root: {hierarchy.root}</span>
                    {hierarchy.has_cycle && (
                      <span className="cycle-badge">⚠️ Cycle Detected</span>
                    )}
                    {hierarchy.depth && (
                      <span className="depth-badge">Depth: {hierarchy.depth}</span>
                    )}
                  </div>
                  {hierarchy.has_cycle ? (
                    <div className="cycle-notice">
                      This tree contains a cycle (no valid tree structure)
                    </div>
                  ) : (
                    <TreeViewer
                      tree={hierarchy.tree}
                      expanded={expandedTrees.has(index)}
                      onToggle={toggleTree}
                      index={index}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Invalid Entries */}
        {response.invalid_entries && response.invalid_entries.length > 0 && (
          <div className="invalid-section">
            <h3>
              Invalid Entries ({response.invalid_entries.length})
            </h3>
            <div className="entries-list">
              {response.invalid_entries.map((entry, index) => (
                <div key={index} className="entry-item invalid">
                  {entry}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Duplicate Edges */}
        {response.duplicate_edges && response.duplicate_edges.length > 0 && (
          <div className="duplicate-section">
            <h3>Duplicate Edges ({response.duplicate_edges.length})</h3>
            <div className="entries-list">
              {response.duplicate_edges.map((edge, index) => (
                <div key={index} className="entry-item duplicate">
                  {edge}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Raw JSON */}
        <div className="json-section">
          <h3>Raw Response (JSON)</h3>
          <pre className="json-display">
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default ResponseDisplay;
