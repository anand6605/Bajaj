/**
 * Cycle Detection Module
 * Detects cycles in graph using DFS
 */

/**
 * Detects if there's a cycle in the graph
 * @param {object} adjacencyList - Graph represented as adjacency list
 * @param {set} allNodes - Set of all nodes
 * @returns {boolean} - True if cycle exists
 */
function hasCycle(adjacencyList, allNodes) {
  const visited = new Set();
  const recursionStack = new Set();

  function dfs(node) {
    visited.add(node);
    recursionStack.add(node);

    const neighbors = adjacencyList.get(node) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) {
          return true;
        }
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(node);
    return false;
  }

  // Check from all nodes to catch all cycles
  for (const node of allNodes) {
    if (!visited.has(node)) {
      if (dfs(node)) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Finds all connected components and checks each for cycles
 * @param {object} adjacencyList - Graph represented as adjacency list
 * @param {set} allNodes - Set of all nodes
 * @returns {array} - Array of { nodes, hasCycle }
 */
function findConnectedComponents(adjacencyList, allNodes) {
  const visited = new Set();
  const components = [];

  function bfs(startNode) {
    const component = new Set();
    const queue = [startNode];
    component.add(startNode);
    visited.add(startNode);

    while (queue.length > 0) {
      const node = queue.shift();
      const neighbors = adjacencyList.get(node) || [];

      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          component.add(neighbor);
          queue.push(neighbor);
        } else if (!component.has(neighbor)) {
          component.add(neighbor);
        }
      }
    }

    return component;
  }

  // Find connected components
  for (const node of allNodes) {
    if (!visited.has(node)) {
      const component = bfs(node);
      const hasComponentCycle = hasCycleInComponent(
        adjacencyList,
        component
      );
      components.push({
        nodes: component,
        hasCycle: hasComponentCycle,
      });
    }
  }

  return components;
}

/**
 * Checks if a component has a cycle
 * @param {object} adjacencyList - Graph represented as adjacency list
 * @param {set} componentNodes - Nodes in the component
 * @returns {boolean} - True if cycle exists in component
 */
function hasCycleInComponent(adjacencyList, componentNodes) {
  const visited = new Set();
  const recursionStack = new Set();

  function dfs(node) {
    visited.add(node);
    recursionStack.add(node);

    const neighbors = adjacencyList.get(node) || [];
    for (const neighbor of neighbors) {
      if (!componentNodes.has(neighbor)) continue;

      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) {
          return true;
        }
      } else if (recursionStack.has(neighbor)) {
        return true;
      }
    }

    recursionStack.delete(node);
    return false;
  }

  for (const node of componentNodes) {
    if (!visited.has(node)) {
      if (dfs(node)) {
        return true;
      }
    }
  }

  return false;
}

module.exports = {
  hasCycle,
  findConnectedComponents,
  hasCycleInComponent,
};
