def dfs(grid, start, end):
    rows, cols = len(grid), len(grid[0])
    visited = set()

    def _dfs(r, c, path):
        if (r, c) in visited or grid[r][c] == 1:
            return False
        visited.add((r, c))
        path.append((r, c))
        if (r, c) == end:
            return True
        for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            nr, nc = r+dr, c+dc
            if 0 <= nr < rows and 0 <= nc < cols:
                if _dfs(nr, nc, path):
                    return True
        path.pop()
        return False

    path = []
    _dfs(start[0], start[1], path)
    return path, len(visited)
