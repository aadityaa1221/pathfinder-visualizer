import { NODE_TYPES } from './gridHelpers';
import { getShortestPath } from './gridHelpers';

const SPEEDS = {
    fast: 5,
    medium: 30,
    slow: 80,
};

export async function solveViaAPI(grid, startNode, endNode, algorithm) {
    try {
        const gridData = grid.map(row =>
            row.map(node => {
                if (node.type === NODE_TYPES.WALL) return 1;
                if (node.type === NODE_TYPES.WEIGHTED) return node.weight;
                return 0;
            })
        );

        const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

        const res = await fetch(`${apiUrl}/api/solve`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                grid: gridData,
                start: [startNode.row, startNode.col],
                end: [endNode.row, endNode.col],
                algorithm,
            }),
        });

        const data = await res.json();
        return data;
    } catch (err) {
        console.warn('API unavailable, using local algorithm:', err);
        return null;
    }
}

export function animate({
    visitedNodes,
    endNode,
    setGrid,
    speed = 'fast',
    onStart,
    onFinish,
    onStats,
}) {
    const delay = SPEEDS[speed] ?? 30;
    onStart?.();

    let i = 0;

    function step() {
        if (i < visitedNodes.length) {
            const node = visitedNodes[i];
            setGrid(prev => {
                const newGrid = prev.map(r => r.map(n => ({ ...n })));
                const cell = newGrid[node.row][node.col];
                if (cell.type !== NODE_TYPES.START && cell.type !== NODE_TYPES.END) {
                    cell.type = NODE_TYPES.VISITED;
                }
                return newGrid;
            });
            i++;
            setTimeout(step, delay);
        } else {
            const pathNodes = getShortestPath(endNode);
            const pathLength = pathNodes.filter(
                n => n.type !== NODE_TYPES.START && n.type !== NODE_TYPES.END
            ).length;

            onStats?.({
                visitedCount: visitedNodes.length,
                pathLength,
                reachable: pathNodes.length > 1,
            });

            animatePath(pathNodes, setGrid, delay, onFinish);
        }
    }

    setTimeout(step, delay);
}

function animatePath(pathNodes, setGrid, delay, onFinish) {
    let j = 0;
    function step() {
        if (j < pathNodes.length) {
            const node = pathNodes[j];
            setGrid(prev => {
                const newGrid = prev.map(r => r.map(n => ({ ...n })));
                const cell = newGrid[node.row][node.col];
                if (cell.type !== NODE_TYPES.START && cell.type !== NODE_TYPES.END) {
                    cell.type = NODE_TYPES.PATH;
                }
                return newGrid;
            });
            j++;
            setTimeout(step, delay * 3);
        } else {
            onFinish?.();
        }
    }
    step();
}

export function clearVisualization(grid, setGrid) {
    setGrid(
        grid.map(row =>
            row.map(node => {
                if (node.type === NODE_TYPES.VISITED || node.type === NODE_TYPES.PATH) {
                    return {
                        ...node,
                        type: NODE_TYPES.UNVISITED,
                        isVisited: false,
                        distance: Infinity,
                        totalCost: Infinity,
                        previousNode: null,
                    };
                }
                return {
                    ...node,
                    isVisited: false,
                    distance: Infinity,
                    totalCost: Infinity,
                    previousNode: null,
                };
            })
        )
    );
}