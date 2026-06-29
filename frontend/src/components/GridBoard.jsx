import React, { useState, useCallback, useRef } from 'react';
import Cell from './Cell';
import { ROWS, COLS, NODE_TYPES } from '../utils/gridHelpers';

export default function GridBoard({ grid, setGrid, isRunning, drawMode }) {
    const [isMouseDown, setIsMouseDown] = useState(false);
    const [draggingType, setDraggingType] = useState(null);
    const animationRef = useRef(null);

    const handleMouseDown = useCallback((row, col) => {
        if (isRunning) return;
        setIsMouseDown(true);
        const node = grid[row][col];

        if (node.type === NODE_TYPES.START || node.type === NODE_TYPES.END) {
            setDraggingType(node.type);
            return;
        }

        setGrid(prev => {
            const newGrid = prev.map(r => r.map(n => ({ ...n })));
            const target = newGrid[row][col];
            if (drawMode === 'wall') {
                target.type = target.type === NODE_TYPES.WALL ? NODE_TYPES.UNVISITED : NODE_TYPES.WALL;
                target.weight = 1;
            } else if (drawMode === 'weight') {
                target.type = NODE_TYPES.WEIGHTED;
                target.weight = 5;
            } else if (drawMode === 'erase') {
                target.type = NODE_TYPES.UNVISITED;
                target.weight = 1;
            }
            return newGrid;
        });
    }, [isRunning, grid, drawMode, setGrid]);

    const handleMouseEnter = useCallback((row, col) => {
        if (!isMouseDown || isRunning) return;

        if (draggingType) {
            setGrid(prev => {
                const newGrid = prev.map(r => r.map(n => ({ ...n })));
                // Clear old position
                for (let r = 0; r < ROWS; r++) {
                    for (let c = 0; c < COLS; c++) {
                        if (newGrid[r][c].type === draggingType) {
                            newGrid[r][c].type = NODE_TYPES.UNVISITED;
                        }
                    }
                }
                // Set new position
                if (newGrid[row][col].type === NODE_TYPES.UNVISITED) {
                    newGrid[row][col].type = draggingType;
                }
                return newGrid;
            });
            return;
        }

        setGrid(prev => {
            const newGrid = prev.map(r => r.map(n => ({ ...n })));
            const target = newGrid[row][col];
            if (target.type === NODE_TYPES.START || target.type === NODE_TYPES.END) return prev;
            if (drawMode === 'wall') {
                target.type = NODE_TYPES.WALL;
                target.weight = 1;
            } else if (drawMode === 'weight') {
                target.type = NODE_TYPES.WEIGHTED;
                target.weight = 5;
            } else if (drawMode === 'erase') {
                target.type = NODE_TYPES.UNVISITED;
                target.weight = 1;
            }
            return newGrid;
        });
    }, [isMouseDown, isRunning, draggingType, drawMode, setGrid]);

    const handleMouseUp = useCallback(() => {
        setIsMouseDown(false);
        setDraggingType(null);
    }, []);

    return (
        <div className="grid-container" onMouseLeave={handleMouseUp}>
            <div
                className="grid"
                style={{ gridTemplateColumns: `repeat(${COLS}, 24px)` }}
            >
                {grid.map((row, rowIdx) =>
                    row.map((node, colIdx) => (
                        <Cell
                            key={`${rowIdx}-${colIdx}`}
                            node={node}
                            onMouseDown={handleMouseDown}
                            onMouseEnter={handleMouseEnter}
                            onMouseUp={handleMouseUp}
                        />
                    ))
                )}
            </div>
        </div>
    );
}