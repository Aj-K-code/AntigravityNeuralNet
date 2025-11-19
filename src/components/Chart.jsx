import React, { useEffect, useRef } from 'react';

export function Chart({ data, label, color, maxDataPoints = 200 }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;

        // Clear
        ctx.fillStyle = '#0a0a0a';
        ctx.fillRect(0, 0, width, height);

        if (!data || data.length === 0) return;

        // Find min/max
        const maxVal = Math.max(...data, 1);
        const minVal = Math.min(...data, 0);
        const range = maxVal - minVal || 1;

        // Draw grid
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 5; i++) {
            const y = (height / 5) * i;
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        // Draw data
        const stepX = width / (maxDataPoints - 1);
        const startIdx = Math.max(0, data.length - maxDataPoints);
        const displayData = data.slice(startIdx);

        // Fill area under curve
        ctx.beginPath();
        ctx.moveTo(0, height);

        displayData.forEach((val, idx) => {
            const x = idx * stepX;
            const normalizedVal = (val - minVal) / range;
            const y = height - (normalizedVal * height);

            if (idx === 0) {
                ctx.lineTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.lineTo(width, height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, `${color}66`);
        gradient.addColorStop(1, `${color}00`);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw line
        ctx.beginPath();
        displayData.forEach((val, idx) => {
            const x = idx * stepX;
            const normalizedVal = (val - minVal) / range;
            const y = height - (normalizedVal * height);

            if (idx === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = color;
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Draw labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.font = '10px Inter';
        ctx.fillText(maxVal.toFixed(1), 5, 15);
        ctx.fillText(minVal.toFixed(1), 5, height - 5);

    }, [data, color, maxDataPoints]);

    return (
        <div className="chart-container">
            <div className="chart-label">{label}</div>
            <canvas
                ref={canvasRef}
                width={400}
                height={120}
                style={{ width: '100%', height: '120px' }}
            />

            <style jsx>{`
        .chart-container {
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 15px;
          margin-bottom: 15px;
        }

        .chart-label {
          font-size: 12px;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 10px;
          font-weight: 600;
        }

        canvas {
          display: block;
          border-radius: 4px;
        }
      `}</style>
        </div>
    );
}
