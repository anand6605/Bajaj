/**
 * Input Validation Module
 * Validates node format and processes input entries
 */

/**
 * Validates if a string is a valid node entry (X->Y format)
 * @param {string} entry - The entry to validate
 * @returns {object} - { isValid: boolean, parent: string|null, child: string|null }
 */
function validateNodeEntry(entry) {
  // Trim whitespace
  const trimmedEntry = entry.trim();

  // Check if empty
  if (!trimmedEntry) {
    return { isValid: false, parent: null, child: null };
  }

  // Check format: X->Y where X and Y are single uppercase letters
  const regex = /^([A-Z])(\-\>)([A-Z])$/;
  const match = trimmedEntry.match(regex);

  if (!match) {
    return { isValid: false, parent: null, child: null };
  }

  const parent = match[1];
  const child = match[3];

  // Check for self-loop
  if (parent === child) {
    return { isValid: false, parent: null, child: null };
  }

  return { isValid: true, parent, child };
}

/**
 * Processes all input data and returns categorized results
 * @param {array} data - Array of node entries
 * @returns {object} - { validEdges, invalidEntries, duplicateEdges }
 */
function processInputData(data) {
  const validEdges = [];
  const invalidEntries = [];
  const duplicateEdges = [];
  const seenEdges = new Set();

  data.forEach((entry) => {
    const validation = validateNodeEntry(entry);

    if (!validation.isValid) {
      // Skip if already in invalid_entries (shouldn't happen but be safe)
      if (!invalidEntries.includes(entry.trim())) {
        invalidEntries.push(entry.trim());
      }
    } else {
      const edge = `${validation.parent}->${validation.child}`;

      if (seenEdges.has(edge)) {
        // Duplicate edge
        if (!duplicateEdges.includes(edge)) {
          duplicateEdges.push(edge);
        }
      } else {
        // Valid new edge
        seenEdges.add(edge);
        validEdges.push({
          parent: validation.parent,
          child: validation.child,
          edge: edge,
        });
      }
    }
  });

  return {
    validEdges,
    invalidEntries,
    duplicateEdges,
  };
}

module.exports = {
  validateNodeEntry,
  processInputData,
};
