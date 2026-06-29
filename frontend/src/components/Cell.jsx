import React, { memo } from 'react';

const Cell = memo(({ node, onMouseDown, onMouseEnter, onMouseUp }) => {
    const { type, weight } = node;

    const getClassName = () => {
        if (type === 'start') return 'cell cell-start';
        if (type === 'end') return 'cell cell-end';
        if (type === 'wall') return 'cell cell-wall';
        if (type === 'visited') return 'cell cell-visited';
        if (type === 'path') return 'cell cell-path';
        if (type === 'weighted') return 'cell cell-weighted';
        return 'cell cell-unvisited';
    };

    return (
        <div
            className={getClassName()}
            onMouseDown={() => onMouseDown(node.row, node.col)}
            onMouseEnter={() => onMouseEnter(node.row, node.col)}
            onMouseUp={onMouseUp}
            title={weight > 1 ? `Weight: ${weight}` : ''}
        >
            {weight > 1 && type !== 'start' && type !== 'end' && (
                <span style={{ fontSize: '9px', color: '#a78bfa', lineHeight: '24px', display: 'block', textAlign: 'center' }}>
                    {weight}
                </span>
            )}
        </div>
    );
});

Cell.displayName = 'Cell';
export default Cell;