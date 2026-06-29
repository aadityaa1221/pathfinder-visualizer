import heapq


def heuristic(a, b):
    return abs(a[0]-b[0]) + abs(a[1]-b[1])


def astar(grid, start, end):
    rows, cols = len(grid), len(grid[0])
    g = {start: 0}
    prev = {}
    heap = [(heuristic(start, end), 0, start)]
    visited = set()

    while heap:
        f, cost, (r, c) = heapq.heappop(heap)
        if (r, c) in visited:
            continue
        visited.add((r, c))

        if (r, c) == end:
            path = []
            node = (r, c)
            while node in prev:
                path.append(node)
                node = prev[node]
            path.append(start)
            return path[::-1], len(visited)

        for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nr, nc = r+dr, c+dc
            if 0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in visited and grid[nr][nc] != 1:
                weight = grid[nr][nc] if grid[nr][nc] > 1 else 1
                ng = cost + weight
                if ng < g.get((nr, nc), float('inf')):
                    g[(nr, nc)] = ng
                    prev[(nr, nc)] = (r, c)
                    heapq.heappush(
                        heap, (ng + heuristic((nr, nc), end), ng, (nr, nc)))

    return [], len(visited)
