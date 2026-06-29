import heapq


def dijkstra(grid, start, end):
    rows, cols = len(grid), len(grid[0])
    dist = {start: 0}
    prev = {}
    heap = [(0, start)]
    visited = set()

    while heap:
        cost, (r, c) = heapq.heappop(heap)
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
                new_cost = cost + weight
                if new_cost < dist.get((nr, nc), float('inf')):
                    dist[(nr, nc)] = new_cost
                    prev[(nr, nc)] = (r, c)
                    heapq.heappush(heap, (new_cost, (nr, nc)))

    return [], len(visited)
