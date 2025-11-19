import React from 'react';
import { Activity, Zap, Heart, Users, TrendingUp, BarChart3 } from 'lucide-react';

export function StatsPanel({ stats, generation, cycle, totalAgentsCreated }) {
    const statItems = [
        {
            icon: Users,
            label: 'Population',
            value: stats.population,
            color: '#00f3ff'
        },
        {
            icon: Heart,
            label: 'Avg Health',
            value: `${(stats.avgHealth * 100).toFixed(1)}%`,
            color: '#21ff84'
        },
        {
            icon: Activity,
            label: 'Avg Age',
            value: Math.floor(stats.avgAge),
            color: '#bc13fe'
        },
        {
            icon: TrendingUp,
            label: 'Max Age',
            value: stats.maxAge,
            color: '#ff6b6b'
        },
        {
            icon: Zap,
            label: 'Food Eaten',
            value: stats.foodEaten,
            color: '#21ff84'
        },
        {
            icon: BarChart3,
            label: 'Births',
            value: stats.births,
            color: '#ffd93d'
        }
    ];

    return (
        <div className="stats-panel">
            <div className="stats-header">
                <h2>Evolution Dashboard</h2>
                <div className="generation-info">
                    <span className="gen-label">Generation</span>
                    <span className="gen-value">{generation}</span>
                    <span className="cycle-label">Cycle: {cycle}</span>
                </div>
            </div>

            <div className="stats-grid">
                {statItems.map((item, idx) => (
                    <div key={idx} className="stat-item" style={{ '--accent-color': item.color }}>
                        <div className="stat-icon">
                            <item.icon size={20} />
                        </div>
                        <div className="stat-content">
                            <div className="stat-label">{item.label}</div>
                            <div className="stat-value">{item.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="meta-stats">
                <div className="meta-item">
                    <span>Total Agents Created:</span>
                    <strong>{totalAgentsCreated}</strong>
                </div>
                <div className="meta-item">
                    <span>Deaths:</span>
                    <strong>{stats.deaths}</strong>
                </div>
                <div className="meta-item">
                    <span>Poison Consumed:</span>
                    <strong style={{ color: '#bc13fe' }}>{stats.poisonEaten}</strong>
                </div>
            </div>

            <style jsx>{`
        .stats-panel {
          background: var(--glass-bg);
          border: var(--glass-border);
          border-radius: 12px;
          padding: 20px;
          backdrop-filter: blur(10px);
          margin-bottom: 20px;
        }

        .stats-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .stats-header h2 {
          font-size: 24px;
          font-weight: 600;
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0;
        }

        .generation-info {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .gen-label {
          font-size: 12px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .gen-value {
          font-size: 28px;
          font-weight: 700;
          color: var(--accent-primary);
          text-shadow: 0 0 20px var(--accent-primary);
        }

        .cycle-label {
          font-size: 14px;
          color: var(--text-secondary);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 15px;
          margin-bottom: 20px;
        }

        .stat-item {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 15px;
          display: flex;
          gap: 12px;
          align-items: center;
          transition: all 0.3s ease;
        }

        .stat-item:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--accent-color);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }

        .stat-icon {
          color: var(--accent-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-content {
          flex: 1;
        }

        .stat-label {
          font-size: 11px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
        }

        .stat-value {
          font-size: 20px;
          font-weight: 700;
          color: var(--text-primary);
        }

        .meta-stats {
          background: rgba(0, 0, 0, 0.3);
          border-radius: 8px;
          padding: 15px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .meta-item {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          color: var(--text-secondary);
        }

        .meta-item strong {
          color: var(--text-primary);
          font-weight: 600;
        }
      `}</style>
        </div>
    );
}
