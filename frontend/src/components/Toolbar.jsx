import React from 'react';

const ALGORITHMS = [
    { id: 'dijkstra', label: "Dijkstra's", desc: 'Weighted shortest' },
    { id: 'astar', label: 'A* Search', desc: 'Heuristic fastest' },
    { id: 'bfs', label: 'BFS', desc: 'Unweighted shortest' },
    { id: 'dfs', label: 'DFS', desc: 'Explores deep' },
];

const SPEEDS = [
    { id: 'fast', label: '⚡ Fast' },
    { id: 'medium', label: '🚶 Medium' },
    { id: 'slow', label: '🐢 Slow' },
];

const DRAW_MODES = [
    { id: 'wall', label: '🚧 Wall', color: 'from-rose-600 to-pink-600' },
    { id: 'weight', label: '⚖️ Weight', color: 'from-purple-600 to-violet-600' },
    { id: 'erase', label: '🧹 Erase', color: 'from-slate-600 to-slate-500' },
];

export default function Toolbar({
    algorithm, setAlgorithm,
    speed, setSpeed,
    drawMode, setDrawMode,
    isRunning,
    onRun, onClearBoard, onClearPath, onGenerateMaze,
}) {
    return (
        <div style={{
            background: 'linear-gradient(180deg, #0d1520 0%, #0a1018 100%)',
            borderBottom: '2px solid #1e3a5f',
            padding: '14px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
        }}>

            {/* ── Row 1: Title + Actions ── */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '26px', fontWeight: 900, color: '#60a5fa', letterSpacing: '-0.5px' }}>
                        ⚡ Pathfinder
                    </span>
                    <span style={{ fontSize: '12px', color: '#64748b', background: '#1e293b', padding: '2px 8px', borderRadius: '99px' }}>
                        Visualizer
                    </span>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <ActionBtn onClick={onGenerateMaze} disabled={isRunning} color="#1e3a5f" hover="#1e4a7f">
                        🎲 Random Maze
                    </ActionBtn>
                    <ActionBtn onClick={onClearPath} disabled={isRunning} color="#1a2535" hover="#223040">
                        🗑 Clear Path
                    </ActionBtn>
                    <ActionBtn onClick={onClearBoard} disabled={isRunning} color="#1a2535" hover="#223040">
                        🔄 Clear Board
                    </ActionBtn>
                    <button
                        onClick={onRun}
                        disabled={isRunning}
                        style={{
                            padding: '10px 28px',
                            borderRadius: '10px',
                            border: 'none',
                            fontSize: '15px',
                            fontWeight: 700,
                            cursor: isRunning ? 'not-allowed' : 'pointer',
                            opacity: isRunning ? 0.5 : 1,
                            background: isRunning
                                ? '#334155'
                                : 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                            color: '#fff',
                            boxShadow: isRunning ? 'none' : '0 0 20px #2563eb60',
                            transition: 'all 0.2s',
                            letterSpacing: '0.3px',
                        }}
                    >
                        {isRunning ? '⏳ Running...' : '▶ Run Algorithm'}
                    </button>
                </div>
            </div>

            {/* ── Row 2: Algorithm + Speed + Draw ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '28px', flexWrap: 'wrap' }}>

                {/* Algorithm */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Label>Algorithm</Label>
                    {ALGORITHMS.map(a => (
                        <button
                            key={a.id}
                            onClick={() => setAlgorithm(a.id)}
                            disabled={isRunning}
                            title={a.desc}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '8px',
                                border: algorithm === a.id ? '2px solid #3b82f6' : '2px solid #1e293b',
                                background: algorithm === a.id
                                    ? 'linear-gradient(135deg, #1d4ed8, #1e40af)'
                                    : '#0f1827',
                                color: algorithm === a.id ? '#fff' : '#94a3b8',
                                fontSize: '13px',
                                fontWeight: algorithm === a.id ? 700 : 500,
                                cursor: isRunning ? 'not-allowed' : 'pointer',
                                transition: 'all 0.15s',
                                boxShadow: algorithm === a.id ? '0 0 12px #3b82f640' : 'none',
                            }}
                        >
                            {a.label}
                        </button>
                    ))}
                </div>

                {/* Divider */}
                <div style={{ width: '1px', height: '36px', background: '#1e293b' }} />

                {/* Speed */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Label>Speed</Label>
                    {SPEEDS.map(s => (
                        <button
                            key={s.id}
                            onClick={() => setSpeed(s.id)}
                            disabled={isRunning}
                            style={{
                                padding: '8px 14px',
                                borderRadius: '8px',
                                border: speed === s.id ? '2px solid #06b6d4' : '2px solid #1e293b',
                                background: speed === s.id ? '#0e4a5a' : '#0f1827',
                                color: speed === s.id ? '#22d3ee' : '#94a3b8',
                                fontSize: '13px',
                                fontWeight: speed === s.id ? 700 : 500,
                                cursor: isRunning ? 'not-allowed' : 'pointer',
                                transition: 'all 0.15s',
                            }}
                        >
                            {s.label}
                        </button>
                    ))}
                </div>

                {/* Divider */}
                <div style={{ width: '1px', height: '36px', background: '#1e293b' }} />

                {/* Draw Mode */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Label>Draw</Label>
                    {DRAW_MODES.map(m => (
                        <button
                            key={m.id}
                            onClick={() => setDrawMode(m.id)}
                            disabled={isRunning}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '8px',
                                border: drawMode === m.id ? '2px solid #e879f9' : '2px solid #1e293b',
                                background: drawMode === m.id ? '#3b0764' : '#0f1827',
                                color: drawMode === m.id ? '#f0abfc' : '#94a3b8',
                                fontSize: '13px',
                                fontWeight: drawMode === m.id ? 700 : 500,
                                cursor: isRunning ? 'not-allowed' : 'pointer',
                                transition: 'all 0.15s',
                                boxShadow: drawMode === m.id ? '0 0 12px #e879f940' : 'none',
                            }}
                        >
                            {m.label}
                        </button>
                    ))}
                </div>

                {/* Legend */}
                <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <LegendDot color="#00ff88" label="Start" />
                    <LegendDot color="#ff4444" label="End" />
                    <LegendDot color="#ff3366" label="Wall" />
                    <LegendDot color="#1a3a6b" label="Visited" />
                    <LegendDot color="#ffd700" label="Path" />
                    <LegendDot color="#9333ea" label="Weight" />
                </div>
            </div>
        </div>
    );
}

function Label({ children }) {
    return (
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.8px', minWidth: 'fit-content' }}>
            {children}
        </span>
    );
}

function LegendDot({ color, label }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: color, flexShrink: 0 }} />
            <span style={{ fontSize: '11px', color: '#64748b' }}>{label}</span>
        </div>
    );
}

function ActionBtn({ children, onClick, disabled, color, hover }) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            style={{
                padding: '9px 18px',
                borderRadius: '8px',
                border: '2px solid #1e293b',
                background: color,
                color: '#94a3b8',
                fontSize: '13px',
                fontWeight: 600,
                cursor: disabled ? 'not-allowed' : 'pointer',
                opacity: disabled ? 0.4 : 1,
                transition: 'all 0.15s',
            }}
        >
            {children}
        </button>
    );
}