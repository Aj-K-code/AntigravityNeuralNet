import React from 'react';
import { Play, Pause, RotateCcw, Settings, Zap, Plus, Minus } from 'lucide-react';

export function ControlPanel({
    isPaused,
    onPlayPause,
    onReset,
    simulationSpeed,
    onSpeedChange,
    onAddAgents,
    onAddFood,
    onAddPoison
}) {
    return (
        <div className="control-panel">
            <div className="control-section">
                <h3>Simulation Controls</h3>
                <div className="button-group">
                    <button className="control-btn primary" onClick={onPlayPause}>
                        {isPaused ? <Play size={18} /> : <Pause size={18} />}
                        <span>{isPaused ? 'Resume' : 'Pause'}</span>
                    </button>

                    <button className="control-btn secondary" onClick={onReset}>
                        <RotateCcw size={18} />
                        <span>Reset</span>
                    </button>
                </div>
            </div>

            <div className="control-section">
                <h3>Simulation Speed</h3>
                <div className="speed-control">
                    <button
                        className="speed-btn"
                        onClick={() => onSpeedChange(Math.max(0.25, simulationSpeed - 0.25))}
                        disabled={simulationSpeed <= 0.25}
                    >
                        <Minus size={16} />
                    </button>

                    <div className="speed-display">
                        <Zap size={16} />
                        <span>{simulationSpeed.toFixed(2)}x</span>
                    </div>

                    <button
                        className="speed-btn"
                        onClick={() => onSpeedChange(Math.min(5, simulationSpeed + 0.25))}
                        disabled={simulationSpeed >= 5}
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            <div className="control-section">
                <h3>Add Elements</h3>
                <div className="button-group">
                    <button className="control-btn add-btn agents" onClick={onAddAgents}>
                        <Plus size={18} />
                        <span>10 Agents</span>
                    </button>

                    <button className="control-btn add-btn food" onClick={onAddFood}>
                        <Plus size={18} />
                        <span>20 Food</span>
                    </button>

                    <button className="control-btn add-btn poison" onClick={onAddPoison}>
                        <Plus size={18} />
                        <span>10 Poison</span>
                    </button>
                </div>
            </div>

            <div className="legend">
                <h3>Legend</h3>
                <div className="legend-items">
                    <div className="legend-item">
                        <div className="legend-dot agent"></div>
                        <span>Neural Agents</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-dot food"></div>
                        <span>Food (+Health)</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-dot poison"></div>
                        <span>Poison (-Health)</span>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .control-panel {
          background: var(--glass-bg);
          border: var(--glass-border);
          border-radius: 12px;
          padding: 20px;
          backdrop-filter: blur(10px);
        }

        .control-section {
          margin-bottom: 25px;
        }

        .control-section:last-child {
          margin-bottom: 0;
        }

        .control-section h3 {
          font-size: 14px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 12px;
          font-weight: 600;
        }

        .button-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .control-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border: none;
          border-radius: 8px;
          font-family: var(--font-main);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-primary);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .control-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .control-btn:active {
          transform: translateY(0);
        }

        .control-btn.primary {
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          border: none;
          color: white;
        }

        .control-btn.primary:hover {
          box-shadow: 0 4px 20px rgba(0, 243, 255, 0.4);
        }

        .control-btn.secondary {
          border-color: var(--accent-tertiary);
        }

        .control-btn.secondary:hover {
          border-color: var(--accent-tertiary);
          box-shadow: 0 4px 15px rgba(33, 255, 132, 0.2);
        }

        .add-btn.agents:hover {
          border-color: #00f3ff;
          box-shadow: 0 4px 15px rgba(0, 243, 255, 0.2);
        }

        .add-btn.food:hover {
          border-color: #21ff84;
          box-shadow: 0 4px 15px rgba(33, 255, 132, 0.2);
        }

        .add-btn.poison:hover {
          border-color: #bc13fe;
          box-shadow: 0 4px 15px rgba(188, 19, 254, 0.2);
        }

        .speed-control {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(0, 0, 0, 0.3);
          padding: 10px;
          border-radius: 8px;
        }

        .speed-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          padding: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .speed-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.1);
          border-color: var(--accent-primary);
        }

        .speed-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .speed-display {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: var(--accent-primary);
          font-weight: 600;
          font-size: 16px;
        }

        .legend {
          background: rgba(0, 0, 0, 0.3);
          padding: 15px;
          border-radius: 8px;
        }

        .legend h3 {
          margin-bottom: 12px;
        }

        .legend-items {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          color: var(--text-secondary);
        }

        .legend-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          box-shadow: 0 0 10px currentColor;
        }

        .legend-dot.agent {
          background: #00f3ff;
          color: #00f3ff;
        }

        .legend-dot.food {
          background: #21ff84;
          color: #21ff84;
        }

        .legend-dot.poison {
          background: #bc13fe;
          color: #bc13fe;
        }
      `}</style>
        </div>
    );
}
