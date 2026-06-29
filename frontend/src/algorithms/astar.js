import { getNeighbors, NODE_TYPES } from '../utils/gridHelpers';

function heuristic(nodeA, nodeB) {
    // Manhattan distance
    return Math.abs(nodeA.row - nodeB.row) + Math.abs(nodeA.col - nodeB.col);
}

export function astar(grid, startNode, endNode) {
    const visitedNodesInOrder = [];

    startNode.distance = 0;
    startNode.totalCost = heuristic(startNode, endNode);

    const openSet = [startNode];
    const closedSet = new Set();

    while (openSet.length > 0) {
        openSet.sort((a, b) => a.totalCost - b.totalCost);
        const current = openSet.shift();

        if (current.type === NODE_TYPES.WALL) continue;
        if (closedSet.has(current)) continue;

        closedSet.add(current);
        current.isVisited = true;
        visitedNodesInOrder.push(current);

        if (current === endNode) return visitedNodesInOrder;

        const neighbors = getNeighbors(current, grid);
        for (const neighbor of neighbors) {
            if (closedSet.has(neighbor)) continue;

            const tentativeG = current.distance + neighbor.weight;
            if (tentativeG < neighbor.distance) {
                neighbor.previousNode = current;
                neighbor.distance = tentativeG;
                neighbor.totalCost = tentativeG + heuristic(neighbor, endNode);

                if (!openSet.includes(neighbor)) {
                    openSet.push(neighbor);
                }
            }
        }
    }
    return visitedNodesInOrder;
}