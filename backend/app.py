from flask import Flask, request, jsonify
from flask_cors import CORS
import time

from algorithms.dijkstra import dijkstra
from algorithms.astar import astar
from algorithms.bfs import bfs
from algorithms.dfs import dfs
from benchmark import run_benchmark

app = Flask(__name__)
CORS(app)

ALGOS = {'dijkstra': dijkstra, 'astar': astar, 'bfs': bfs, 'dfs': dfs}


@app.route('/api/solve', methods=['POST'])
def solve():
    data = request.get_json()
    grid = data['grid']       # 2D list: 0=open, 1=wall, N=weight
    start = tuple(data['start'])
    end = tuple(data['end'])
    algo = data.get('algorithm', 'dijkstra')

    if algo not in ALGOS:
        return jsonify({'error': 'Unknown algorithm'}), 400

    t0 = time.perf_counter()
    path, visited = ALGOS[algo](grid, start, end)
    elapsed = (time.perf_counter() - t0) * 1000

    return jsonify({
        'path':          path,
        'visited_count': visited,
        'path_length':   len(path),
        'time_ms':       round(elapsed, 3),
        'algorithm':     algo,
    })


@app.route('/api/benchmark', methods=['POST'])
def benchmark():
    data = request.get_json()
    grid = data['grid']
    start = tuple(data['start'])
    end = tuple(data['end'])
    runs = data.get('runs', 5)

    results = run_benchmark(grid, start, end, runs)
    return jsonify(results)


@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'message': 'Pathfinder API running'})


if __name__ == '__main__':
    app.run(debug=True, port=5000)
