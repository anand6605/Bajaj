/**
 * BFHL Route Handler
 * Main POST /bfhl endpoint implementation
 */

const { processInputData } = require("./validation");
const { buildTreeHierarchies } = require("./treeBuilder");
const { findConnectedComponents } = require("./cycleDetector");

/**
 * Main handler for POST /bfhl endpoint
 */
async function processBFHL(req, res) {
  try {
    // Validate request format
    if (!req.body || !Array.isArray(req.body.data)) {
      return res.status(400).json({
        error: "Invalid request format. Expected { data: [...] }",
      });
    }

    const inputData = req.body.data;

    // Process input data
    const { validEdges, invalidEntries, duplicateEdges } =
      processInputData(inputData);

    // Build graph structures
    const adjacencyList = new Map();
    const allNodes = new Set();

    validEdges.forEach((edge) => {
      allNodes.add(edge.parent);
      allNodes.add(edge.child);

      if (!adjacencyList.has(edge.parent)) {
        adjacencyList.set(edge.parent, []);
      }
      adjacencyList.get(edge.parent).push(edge.child);
    });

    // If no valid edges, return empty hierarchies
    let hierarchies = [];
    if (allNodes.size === 0) {
      hierarchies = [];
    } else {
      // Build tree hierarchies
      hierarchies = buildTreeHierarchies(validEdges, adjacencyList, allNodes);
    }

    // Calculate summary
    const nonCyclicTrees = hierarchies.filter((h) => !h.has_cycle);
    const cyclicTrees = hierarchies.filter((h) => h.has_cycle);

    let largestTreeRoot = null;
    let maxDepth = 0;

    nonCyclicTrees.forEach((tree) => {
      if (tree.depth > maxDepth) {
        maxDepth = tree.depth;
        largestTreeRoot = tree.root;
      } else if (tree.depth === maxDepth && largestTreeRoot) {
        // Tiebreaker: lexicographically smaller
        if (tree.root < largestTreeRoot) {
          largestTreeRoot = tree.root;
        }
      }
    });

    // Prepare response
    const response = {
      user_id: "gottupallianandprakash_06062005",
      email_id: "ga0502@srmist.edu.in",
      college_roll_number: "RA2311003020680",
      hierarchies: hierarchies,
      invalid_entries: invalidEntries,
      duplicate_edges: duplicateEdges,
      summary: {
        total_trees: nonCyclicTrees.length,
        total_cycles: cyclicTrees.length,
        largest_tree_root: largestTreeRoot,
      },
    };

    res.json(response);
  } catch (error) {
    console.error("Error processing request:", error);
    res.status(500).json({
      error: "Internal server error",
      message: error.message,
    });
  }
}

module.exports = {
  processBFHL,
};
