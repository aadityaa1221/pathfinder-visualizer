import time
from algorithms.dijkstra import dijkstra
from algorithms.astar import astar
from algorithms.bfs import bfs
from algorithms.dfs import dfs

ALGOS = {'dijkstra': dijkstra, 'astar': astar, 'bfs': bfs, 'dfs': dfs}


def run_benchmark(grid, start, end, runs=5):
    results = {}
    for name, fn in ALGOS.items():
        times = []
        path, visited = [], 0
        for _ in range(runs):
            t0 = time.perf_counter()
            path, visited = fn(grid, start, end)
            times.append((time.perf_counter() - t0) * 1000)

        results[name] = {
            'avg_ms':        round(sum(times) / len(times), 3),
            'min_ms':        round(min(times), 3),
            'max_ms':        round(max(times), 3),
            'path_length':   len(path),
            'nodes_visited': visited,
        }
    return results
