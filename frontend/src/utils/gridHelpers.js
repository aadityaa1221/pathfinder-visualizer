export const ROWS = 20;
export const COLS = 50;

export const NODE_TYPES = {
    UNVISITED: 'unvisited',
    WALL: 'wall',
    START: 'start',
    END: 'end',
    VISITED: 'visited',
    PATH: 'path',
    WEIGHTED: 'weighted',
};

export function createGrid(startNode, endNode) {
    const grid = [];
    for (let row = 0; row < ROWS; row++) {
        const currentRow = [];
        for (let col = 0; col < COLS; col++) {
            currentRow.push(createNode(row, col, startNode, endNode));
        }
        grid.push(currentRow);
    }
    return grid;
}

export function createNode(row, col, startNode, endNode) {
    return {
        row,
        col,
        type:
            row === startNode.row && col === startNode.col
                ? NODE_TYPES.START
                : row === endNode.row && col === endNode.col
                    ? NODE_TYPES.END
                    : NODE_TYPES.UNVISITED,
        distance: Infinity,
        totalCost: Infinity,
        isVisited: false,
        previousNode: null,
        weight: 1,
    };
}

export function getNeighbors(node, grid) {
    const neighbors = [];
    const { row, col } = node;
    if (row > 0) neighbors.push(grid[row - 1][col]);
    if (row < ROWS - 1) neighbors.push(grid[row + 1][col]);
    if (col > 0) neighbors.push(grid[row][col - 1]);
    if (col < COLS - 1) neighbors.push(grid[row][col + 1]);
    return neighbors.filter(n => n.type !== NODE_TYPES.WALL);
}

export function getShortestPath(endNode) {
    const path = [];
    let current = endNode;
    while (current !== null) {
        path.unshift(current);
        current = current.previousNode;
    }
    return path;
}

export function cloneGrid(grid) {
    return grid.map(row =>
        row.map(node => ({ ...node, previousNode: null }))
    );
}