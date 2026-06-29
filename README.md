# ⚡ Pathfinder Visualizer

> An interactive real-time graph algorithm visualizer — built with React, Vite, and Flask.

![Pathfinder Demo](https://img.shields.io/badge/status-live-brightgreen)
![React](https://img.shields.io/badge/React-19-blue)
![Flask](https://img.shields.io/badge/Flask-3.0-lightgrey)
![Python](https://img.shields.io/badge/Python-3.14-yellow)

---

## 🎯 What It Does

Draw walls, place weighted nodes, then watch 4 different pathfinding algorithms
race to find a route — step by step, cell by cell, in real time.

---

## 🧠 Algorithms Implemented

| Algorithm | Weighted | Shortest Path | Strategy |
|-----------|----------|---------------|----------|
| Dijkstra's | ✅ | ✅ Guaranteed | Explore cheapest node first |
| A* Search  | ✅ | ✅ Guaranteed | Dijkstra + heuristic guess |
| BFS        | ❌ | ✅ Guaranteed | Explore layer by layer |
| DFS        | ❌ | ❌ Not guaranteed | Explore as deep as possible |

---

## 🛠 Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, Vite, Tailwind CSS |
| Algorithms (JS) | Vanilla JS — Dijkstra, A*, BFS, DFS |
| Backend | Python 3.14, Flask, Flask-CORS |
| Algorithms (Python) | Heapq-based Dijkstra, A*, BFS, DFS |
| Deployment | Vercel (frontend) + Render (backend) |

---

## 🚀 Running Locally

### Frontend
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate     # Mac/Linux
pip install -r requirements.txt
python3 app.py
# → http://127.0.0.1:5000
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/solve` | Run one algorithm, returns path + stats |
| POST | `/api/benchmark` | Run all 4 algorithms and compare |
| GET  | `/api/health` | Health check |

### Example `/api/solve` request
```json
{
  "grid": [[0,0,1,0],[0,0,0,0]],
  "start": [0, 0],
  "end":   [1, 3],
  "algorithm": "astar"
}
```

### Example response
```json
{
  "algorithm": "astar",
  "path": [[0,0],[1,0],[1,1],[1,2],[1,3]],
  "path_length": 5,
  "visited_count": 6,
  "time_ms": 0.042
}
```

---

## 🎮 How To Use

| Action | How |
|--------|-----|
| Draw walls | Click or drag on the grid |
| Add weights | Select Weight mode, then click cells |
| Move start/end | Drag the green/red node |
| Generate maze | Click 🎲 Random Maze |
| Run algorithm | Select algorithm → click ▶ Run |
| Compare speed | Switch between Fast / Medium / Slow |

---

## 📁 Project Structure
