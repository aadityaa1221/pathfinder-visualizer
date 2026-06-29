import React from 'react';

export default function StatsPanel({ stats, algorithm }) {
    const ALGO_INFO = {
        dijkstra: { name: 'Dijkstra', guarantee: 'Guaranteed shortest', weighted: true },
        astar: { name: 'A*', guarantee: 'Guaranteed shortest', weighted: true },
        bfs: { name: 'BFS', guarantee: 'Guaranteed shortest', weighted: false },
        dfs: { name: 'DFS', guarantee: 'Not guaranteed', weighted: false },
    };

    const info = ALGO_INFO[algorithm];

    return (
        <div className="flex items-center gap-6 px-4 py-2 bg-gray-900 border-t border-gray-800 text-sm">
            <div className="flex gap-6">
                <span className="text-gray-400">
                    Algorithm: <span className="text-blue-400 font-medium">{info.name}</span>
                </span>
                <span className="text-gray-400">
                    Path: <span className={info.guarantee === 'Guaranteed shortest' ? 'text-green-400' : 'text-yellow-400'}>
                        {info.guarantee}
                    </span>
                </span>
                <span className="text-gray-400">
                    Weights: <span className={info.weighted ? 'text-green-400' : 'text-red-400'}>
                        {info.weighted ? 'Supported' : 'Ignored'}
                    </span>
                </span>
            </div>

            {stats && (
                <div className="flex gap-6 ml-auto">
                    <span className="text-gray-400">
                        Nodes visited: <span className="text-amber-400 font-mono">{stats.visitedCount}</span>
                    </span>
                    {stats.reachable ? (
                        <span className="text-gray-400">
                            Path length: <span className="text-emerald-400 font-mono">{stats.pathLength}</span>
                        </span>
                    ) : (
                        <span className="text-red-400">No path found!</span>
                    )}
                </div>
            )}
        </div>
    );
}