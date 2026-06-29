import { useState, useCallback, useRef } from 'react';
import { createGrid, NODE_TYPES, ROWS, COLS, cloneGrid } from '../utils/gridHelpers';
import { dijkstra } from '../algorithms/dijkstra';
import { astar } from '../algorithms/astar';
import { bfs } from '../algorithms/bfs';
import { dfs } from '../algorithms/dfs';
import { animate, clearVisualization } from '../utils/animator';

const DEFAULT_START = { row: 10, col: 5 };
const DEFAULT_END = { row: 10, col: 44 };

const ALGORITHMS = { dijkstra, astar, bfs, dfs };

export function usePathfinder() {
    const [grid, setGrid] = useState(() => createGrid(DEFAULT_START, DEFAULT_END));
    const [algorithm, setAlgorithm] = useState('dijkstra');
    const [speed, setSpeed] = useState('fast');
    const [drawMode, setDrawMode] = useState('wall');
    const [isRunning, setIsRunning] = useState(false);
    const [stats, setStats] = useState(null);

    const startRef = useRef(DEFAULT_START);
    const endRef = useRef(DEFAULT_END);

    const findStartEnd = useCallback((g) => {
        let start = null, end = null;
        for (const row of g) {
            for (const node of row) {
                if (node.type === NODE_TYPES.START) start = node;
                if (node.type === NODE_TYPES.END) end = node;
            }
        }
        return { start, end };
    }, []);

    const runAlgorithm = useCallback(() => {
        if (isRunning) return;
        setStats(null);

        const working = cloneGrid(grid);
        const { start, end } = findStartEnd(working);
        if (!start || !end) return;

        const algoFn = ALGORITHMS[algorithm];
        const visited = algoFn(working, working[start.row][start.col], working[end.row][end.col]);

        animate({
            visitedNodes: visited,
            endNode: working[end.row][end.col],
            setGrid,
            speed,
            onStart: () => setIsRunning(true),
            onFinish: () => setIsRunning(false),
            onStats: setStats,
        });
    }, [isRunning, grid, algorithm, speed, findStartEnd]);

    const clearBoard = useCallback(() => {
        setGrid(createGrid(DEFAULT_START, DEFAULT_END));
        setStats(null);
        setIsRunning(false);
    }, []);

    const clearPath = useCallback(() => {
        clearVisualization(grid, setGrid);
        setStats(null);
    }, [grid]);

    const generateMaze = useCallback(() => {
        const newGrid = createGrid(DEFAULT_START, DEFAULT_END);
        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (
                    newGrid[r][c].type === NODE_TYPES.UNVISITED &&
                    Math.random() < 0.3
                ) {
                    newGrid[r][c].type = NODE_TYPES.WALL;
                }
            }
        }
        setGrid(newGrid);
        setStats(null);
    }, []);

    return {
        grid, setGrid,
        algorithm, setAlgorithm,
        speed, setSpeed,
        drawMode, setDrawMode,
        isRunning,
        stats,
        runAlgorithm,
        clearBoard,
        clearPath,
        generateMaze,
    };
}