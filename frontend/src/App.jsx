import React from 'react';
import GridBoard from './components/GridBoard';
import Toolbar from './components/Toolbar';
import StatsPanel from './components/StatsPanel';
import { usePathfinder } from './hooks/usePathfinder';

export default function App() {
  const {
    grid, setGrid,
    algorithm, setAlgorithm,
    speed, setSpeed,
    drawMode, setDrawMode,
    isRunning,
    stats,
    runAlgorithm,
    clearBoard,
    clearPath,
    generateMaze,
  } = usePathfinder();

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#060a12',
      overflow: 'hidden',
    }}>
      {/* Toolbar at top */}
      <Toolbar
        algorithm={algorithm} setAlgorithm={setAlgorithm}
        speed={speed} setSpeed={setSpeed}
        drawMode={drawMode} setDrawMode={setDrawMode}
        isRunning={isRunning}
        onRun={runAlgorithm}
        onClearBoard={clearBoard}
        onClearPath={clearPath}
        onGenerateMaze={generateMaze}
      />

      {/* Grid — fills remaining space, fully centered */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'auto',
        padding: '16px',
      }}>
        <GridBoard
          grid={grid}
          setGrid={setGrid}
          isRunning={isRunning}
          drawMode={drawMode}
        />
      </div>

      {/* Stats at bottom */}
      <StatsPanel stats={stats} algorithm={algorithm} />
    </div>
  );
}