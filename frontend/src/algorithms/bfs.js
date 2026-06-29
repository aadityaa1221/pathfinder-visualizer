import { getNeighbors, NODE_TYPES } from '../utils/gridHelpers';

export function bfs(grid, startNode, endNode) {
    const visitedNodesInOrder = [];
    const queue = [startNode];
    startNode.isVisited = true;

    while (queue.length) {
        const current = queue.shift();
        if (current.type === NODE_TYPES.WALL) continue;

        visitedNodesInOrder.push(current);
        if (current === endNode) return visitedNodesInOrder;

        const neighbors = getNeighbors(current, grid);
        for (const neighbor of neighbors) {
            if (!neighbor.isVisited && neighbor.type !== NODE_TYPES.WALL) {
                neighbor.isVisited = true;
                neighbor.previousNode = current;
                queue.push(neighbor);
            }
        }
    }
    return visitedNodesInOrder;
}