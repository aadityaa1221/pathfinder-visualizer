import { getNeighbors, NODE_TYPES } from '../utils/gridHelpers';

export function dijkstra(grid, startNode, endNode) {
    const visitedNodesInOrder = [];
    startNode.distance = 0;

    const unvisited = getAllNodes(grid);

    while (unvisited.length) {
        sortByDistance(unvisited);
        const closest = unvisited.shift();

        if (closest.type === NODE_TYPES.WALL) continue;
        if (closest.distance === Infinity) break;

        closest.isVisited = true;
        visitedNodesInOrder.push(closest);

        if (closest === endNode) return visitedNodesInOrder;

        updateUnvisitedNeighbors(closest, grid);
    }
    return visitedNodesInOrder;
}

function updateUnvisitedNeighbors(node, grid) {
    const unvisitedNeighbors = getNeighbors(node, grid).filter(n => !n.isVisited);
    for (const neighbor of unvisitedNeighbors) {
        const newDist = node.distance + neighbor.weight;
        if (newDist < neighbor.distance) {
            neighbor.distance = newDist;
            neighbor.previousNode = node;
        }
    }
}

function sortByDistance(nodes) {
    nodes.sort((a, b) => a.distance - b.distance);
}

function getAllNodes(grid) {
    const nodes = [];
    for (const row of grid) {
        for (const node of row) {
            nodes.push(node);
        }
    }
    return nodes;
}