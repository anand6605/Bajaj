/**
 * Tree Builder Module
 * Builds tree structures from valid edges and calculates depths
 */

const { hasCycleInComponent } = require("./cycleDetector");

/**
 * Builds tree hierarchy from valid edges
 * @param {array} validEdges - Array of valid edges
 * @param {object} adjacencyList - Graph as adjacency list
 * @param {set} allNodes - All nodes in the graph
 * @returns {array} - Array of tree hierarchies
 */
function buildTreeHierarchies(validEdges, adjacencyList, allNodes) {
  // Find connected components first
  const components = findConnectedComponents(adjacencyList, allNodes);

  const hierarchies = [];

  components.forEach((component) => {
    const { nodes: componentNodes, hasCycle: componentHasCycle } = component;

    if (componentHasCycle) {
      // If cycle exists, use lexicographically smallest node as root
      const nodesArray = Array.from(componentNodes);
      nodesArray.sort();
      const root = nodesArray[0];

      hierarchies.push({
        root: root,
        tree: {},
        has_cycle: true,
      });
    } else {
      // Find root in this component (node that is not a child in this component)
      const parents = new Set();
      const children = new Set();

      validEdges.forEach((edge) => {
        if (componentNodes.has(edge.parent)) {
          parents.add(edge.parent);
        }
        if (componentNodes.has(edge.child)) {
          children.add(edge.child);
        }
      });

      // Find roots in this component
      let roots = [];
      for (const node of componentNodes) {
        if (!children.has(node)) {
          roots.push(node);
        }
      }

      // If no roots in this component (shouldn't happen if no cycle), use lex smallest
      if (roots.length === 0) {
        const nodesArray = Array.from(componentNodes);
        nodesArray.sort();
        roots = [nodesArray[0]];
      }

      // Sort roots
      roots.sort();

      // Build tree for each root (but typically there's only one per component)
      roots.forEach((root) => {
        // Build subgraph for this component
        const subgraph = new Map();
        for (const node of componentNodes) {
          const neighbors = adjacencyList.get(node) || [];
          const filteredNeighbors = neighbors.filter((n) =>
            componentNodes.has(n)
          );
          subgraph.set(node, filteredNeighbors);
        }

        const tree = buildTreeStructure(root, subgraph);
        const depth = calculateDepth(tree);

        hierarchies.push({
          root: root,
          tree: tree,
          depth: depth,
        });
      });
    }
  });

  return hierarchies;
}

/**
 * Finds connected components (considering directed edges)
 * @param {object} adjacencyList - Graph as adjacency list
 * @param {set} allNodes - All nodes
 * @returns {array} - Array of components with nodes and cycle info
 */
function findConnectedComponents(adjacencyList, allNodes) {
  const visited = new Set();
  const components = [];

  // Build reverse adjacency list for undirected traversal
  const reverseAdjacencyList = new Map();
  for (const node of allNodes) {
    if (!reverseAdjacencyList.has(node)) {
      reverseAdjacencyList.set(node, []);
    }
    const neighbors = adjacencyList.get(node) || [];
    for (const neighbor of neighbors) {
      if (!reverseAdjacencyList.has(neighbor)) {
        reverseAdjacencyList.set(neighbor, []);
      }
      reverseAdjacencyList.get(neighbor).push(node);
    }
  }

  // Find components using BFS (treating graph as undirected for connectivity)
  function bfs(startNode) {
    const component = new Set();
    const queue = [startNode];
    component.add(startNode);
    visited.add(startNode);

    while (queue.length > 0) {
      const node = queue.shift();

      // Forward edges
      const neighbors = adjacencyList.get(node) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          component.add(neighbor);
          queue.push(neighbor);
        }
      }

      // Backward edges (for undirected connectivity)
      const backwardNeighbors = reverseAdjacencyList.get(node) || [];
      for (const neighbor of backwardNeighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          component.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return component;
  }

  // Find all components
  for (const node of allNodes) {
    if (!visited.has(node)) {
      const componentNodes = bfs(node);
      const { hasCycleInComponent } = require("./cycleDetector");
      const subgraph = new Map();

      for (const n of componentNodes) {
        const neighbors = adjacencyList.get(n) || [];
        const filteredNeighbors = neighbors.filter((neighbor) =>
          componentNodes.has(neighbor)
        );
        subgraph.set(n, filteredNeighbors);
      }

      const hasCycle = hasCycleInComponent(subgraph, componentNodes);
      components.push({
        nodes: componentNodes,
        hasCycle: hasCycle,
      });
    }
  }

  return components;
}

/**
 * Builds nested tree structure from root
 * @param {string} root - Root node
 * @param {object} adjacencyList - Graph as adjacency list
 * @returns {object} - Nested tree structure
 */
function buildTreeStructure(root, adjacencyList) {
  const tree = {};

  function buildNode(node) {
    const children = adjacencyList.get(node) || [];
    const nodeObj = {};

    for (const child of children) {
      nodeObj[child] = buildNode(child);
    }

    return nodeObj;
  }

  tree[root] = buildNode(root);
  return tree;
}

/**
 * Calculates depth of tree (longest path from root to leaf)
 * @param {object} tree - Tree structure
 * @returns {number} - Depth (counting nodes)
 */
function calculateDepth(tree) {
  function getDepthOfNode(node) {
    // If node is empty object, it's a leaf (depth 1 for the node itself)
    if (Object.keys(node).length === 0) {
      return 1;
    }

    let maxChildDepth = 0;
    for (const key in node) {
      const childDepth = getDepthOfNode(node[key]);
      maxChildDepth = Math.max(maxChildDepth, childDepth);
    }

    // Add 1 for the current node itself
    return maxChildDepth + 1;
  }

  // Find the root key and calculate depth
  // The root is counted as level 1, then we add the depth of its subtree
  for (const rootKey in tree) {
    const rootChildren = tree[rootKey];
    // If root has no children, depth is 1
    if (Object.keys(rootChildren).length === 0) {
      return 1;
    }
    // Otherwise, calculate depth of children and add 1 for root
    let maxChildDepth = 0;
    for (const childKey in rootChildren) {
      const childDepth = getDepthOfNode(rootChildren[childKey]);
      maxChildDepth = Math.max(maxChildDepth, childDepth);
    }
    return maxChildDepth + 1;
  }

  return 0;
}

module.exports = {
  buildTreeHierarchies,
  findConnectedComponents,
  buildTreeStructure,
  calculateDepth,
};
