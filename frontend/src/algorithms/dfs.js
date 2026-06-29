import { getNeighbors, NODE_TYPES } from '../utils/gridHelpers';

export function dfs(grid, startNode, endNode) {
    const visitedNodesInOrder = [];
    const stack = [startNode];

    while (stack.length) {
        const current = stack.pop();
        if (current.isVisited || current.type === NODE_TYPES.WALL) continue;

        current.isVisited = true;
        visitedNodesInOrder.push(current);

        if (current === endNode) return visitedNodesInOrder;

        const neighbors = getNeighbors(current, grid);
        for (const neighbor of neighbors) {
            if (!neighbor.isVisited && neighbor.type !== NODE_TYPES.WALL) {
                neighbor.previousNode = current;
                stack.push(neighbor);
            }
        }
    }
    return visitedNodesInOrder;
}