import React, { useEffect, useRef, useState } from 'react';
import { World } from './simulation/World';
import { StatsPanel } from './components/StatsPanel';
import { Chart } from './components/Chart';
import { ControlPanel } from './components/ControlPanel';
import { Vector2 } from './simulation/Vector2';
import { Agent } from './simulation/Agent';
import './App.css';

function App() {
  const canvasRef = useRef(null);
  const worldRef = useRef(null);
  const animationRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [stats, setStats] = useState({
    population: 0,
    avgAge: 0,
    avgHealth: 0,
    maxAge: 0,
    foodEaten: 0,
    poisonEaten: 0,
    deaths: 0,
    births: 0
  });
  const [generation, setGeneration] = useState(1);
  const [cycle, setCycle] = useState(0);
  const [totalAgentsCreated, setTotalAgentsCreated] = useState(0);
  const [history, setHistory] = useState({
    population: [],
    avgAge: [],
    avgHealth: [],
    foodCount: [],
    maxAge: []
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    // Set canvas size
    const updateCanvasSize = () => {
      const container = canvas.parentElement;
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;

      // Reinitialize world if it exists
      if (worldRef.current) {
        const oldWorld = worldRef.current;
        worldRef.current = new World(canvas.width, canvas.height);
        // Try to preserve some agents if resizing
        if (oldWorld.agents.length > 0) {
          worldRef.current.agents = oldWorld.agents.map(agent => {
            // Adjust positions if needed
            if (agent.position.x > canvas.width) agent.position.x = canvas.width - 10;
            if (agent.position.y > canvas.height) agent.position.y = canvas.height - 10;
            return agent;
          });
        }
      } else {
        worldRef.current = new World(canvas.width, canvas.height);
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Animation loop
    let lastTime = performance.now();
    let accumulator = 0;
    const targetFPS = 60;
    const frameTime = 1000 / targetFPS;

    const animate = (currentTime) => {
      if (!isPaused && worldRef.current) {
        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;
        accumulator += deltaTime * simulationSpeed;

        while (accumulator >= frameTime) {
          worldRef.current.update();
          accumulator -= frameTime;
        }

        worldRef.current.render(ctx);

        // Update React state every few frames
        if (worldRef.current.cycle % 15 === 0) {
          setStats({ ...worldRef.current.stats });
          setGeneration(worldRef.current.generation);
          setCycle(worldRef.current.cycle);
          setTotalAgentsCreated(worldRef.current.totalAgentsCreated);

          // We must clone the arrays to trigger React re-renders for the Charts
          // otherwise the array reference stays the same and useEffect doesn't fire
          setHistory({
            population: [...worldRef.current.history.population],
            avgAge: [...worldRef.current.history.avgAge],
            avgHealth: [...worldRef.current.history.avgHealth],
            foodCount: [...worldRef.current.history.foodCount],
            maxAge: [...worldRef.current.history.maxAge]
          });
        }
      } else if (worldRef.current) {
        // Still render even when paused
        worldRef.current.render(ctx);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, [isPaused, simulationSpeed]);

  const handlePlayPause = () => {
    setIsPaused(!isPaused);
  };

  const handleReset = () => {
    if (worldRef.current && canvasRef.current) {
      worldRef.current = new World(canvasRef.current.width, canvasRef.current.height);
      setStats({ ...worldRef.current.stats });
      setGeneration(1);
      setCycle(0);
      setTotalAgentsCreated(worldRef.current.totalAgentsCreated);
      setHistory({ ...worldRef.current.history });
    }
  };

  const handleSpeedChange = (newSpeed) => {
    setSimulationSpeed(newSpeed);
  };

  const handleAddAgents = () => {
    if (worldRef.current) {
      const world = worldRef.current;
      for (let i = 0; i < 10; i++) {
        const x = Math.random() * world.width;
        const y = Math.random() * world.height;
        world.agents.push(new Agent(x, y));
        world.totalAgentsCreated++;
      }
    }
  };

  const handleAddFood = () => {
    if (worldRef.current) {
      const world = worldRef.current;
      for (let i = 0; i < 20; i++) {
        world.foods.push(Vector2.random(world.width, world.height));
      }
    }
  };

  const handleAddPoison = () => {
    if (worldRef.current) {
      const world = worldRef.current;
      for (let i = 0; i < 10; i++) {
        world.poisons.push(Vector2.random(world.width, world.height));
      }
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="title-section">
            <h1 className="app-title">Neural Evolution Simulator</h1>
            <p className="app-subtitle">Watch AI agents evolve through natural selection</p>
          </div>
          <div className="header-stats">
            <div className="header-stat">
              <span className="stat-label">Agents</span>
              <span className="stat-value">{stats.population}</span>
            </div>
            <div className="header-stat">
              <span className="stat-label">Gen</span>
              <span className="stat-value">{generation}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="main-content">
        <div className="sidebar left">
          <StatsPanel
            stats={stats}
            generation={generation}
            cycle={cycle}
            totalAgentsCreated={totalAgentsCreated}
          />

          <div className="charts-section">
            <h3 className="section-title">Real-time Analytics</h3>
            <Chart
              data={history.population}
              label="Population Over Time"
              color="#00f3ff"
            />
            <Chart
              data={history.avgHealth}
              label="Average Health"
              color="#21ff84"
            />
            <Chart
              data={history.maxAge}
              label="Maximum Age"
              color="#bc13fe"
            />
            <Chart
              data={history.foodCount}
              label="Food Supply"
              color="#ffd93d"
            />
          </div>
        </div>

        <div className="simulation-container">
          <canvas ref={canvasRef} className="simulation-canvas" />
          <div className="canvas-overlay">
            <div className="info-badge">
              <span>🧠 Neural Network: 9→16→2</span>
            </div>
          </div>
        </div>

        <div className="sidebar right">
          <ControlPanel
            isPaused={isPaused}
            onPlayPause={handlePlayPause}
            onReset={handleReset}
            simulationSpeed={simulationSpeed}
            onSpeedChange={handleSpeedChange}
            onAddAgents={handleAddAgents}
            onAddFood={handleAddFood}
            onAddPoison={handleAddPoison}
          />

          <div className="info-panel">
            <h3>About This Simulation</h3>
            <p>
              This is a complex evolutionary neural network simulation where autonomous agents
              learn to survive through natural selection.
            </p>
            <ul>
              <li><strong>Neural Networks:</strong> Each agent has a brain (9 inputs, 16 hidden neurons, 2 outputs)</li>
              <li><strong>Evolution:</strong> Successful agents reproduce with mutation</li>
              <li><strong>Survival:</strong> Agents must find food while avoiding poison</li>
              <li><strong>Adaptation:</strong> Over generations, behaviors improve</li>
            </ul>

            <h4>Technical Details</h4>
            <ul className="tech-list">
              <li>Custom physics engine with Vector2 math</li>
              <li>Neural network with sigmoid activation</li>
              <li>Genetic algorithm with mutation rate</li>
              <li>Real-time statistics and data visualization</li>
              <li>Canvas rendering with WebGL-like effects</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
