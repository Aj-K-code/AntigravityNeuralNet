import { Vector2 } from './Vector2';
import { Agent } from './Agent';

export class World {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.agents = [];
        this.foods = [];
        this.poisons = [];

        this.generation = 1;
        this.cycle = 0;
        this.totalAgentsCreated = 0;

        // Stats
        this.stats = {
            population: 0,
            avgAge: 0,
            avgHealth: 0,
            maxAge: 0,
            foodEaten: 0,
            poisonEaten: 0,
            deaths: 0,
            births: 0
        };

        this.history = {
            population: [],
            avgAge: [],
            avgHealth: [],
            foodCount: [],
            maxAge: []
        };

        this.initialize();
    }

    initialize() {
        // Spawn initial agents
        for (let i = 0; i < 30; i++) {
            let x = Math.random() * this.width;
            let y = Math.random() * this.height;
            this.agents.push(new Agent(x, y));
            this.totalAgentsCreated++;
        }

        // Spawn food
        for (let i = 0; i < 80; i++) {
            this.foods.push(Vector2.random(this.width, this.height));
        }

        // Spawn poison
        for (let i = 0; i < 30; i++) {
            this.poisons.push(Vector2.random(this.width, this.height));
        }
    }

    update() {
        this.cycle++;

        // Update agents
        for (let agent of this.agents) {
            agent.think(this.foods, this.poisons);
            agent.update(this.width, this.height);

            // Try to eat food
            if (agent.eat(this.foods, 0.4)) {
                this.stats.foodEaten++;
            }

            // Try to eat poison (bad!)
            if (agent.eat(this.poisons, -0.6)) {
                this.stats.poisonEaten++;
            }
        }

        // Remove dead agents
        for (let i = this.agents.length - 1; i >= 0; i--) {
            if (this.agents[i].dead) {
                this.agents.splice(i, 1);
                this.stats.deaths++;
            }
        }

        // Reproduction
        if (this.agents.length > 0 && this.cycle % 60 === 0) {
            // Select healthiest agents to reproduce
            let sorted = [...this.agents].sort((a, b) => b.health - a.health);
            let topPerformers = sorted.slice(0, Math.min(10, Math.floor(sorted.length * 0.3)));

            for (let parent of topPerformers) {
                if (parent.health > 0.7 && this.agents.length < 100) {
                    let child = parent.clone();
                    this.agents.push(child);
                    this.stats.births++;
                    this.totalAgentsCreated++;
                }
            }
        }

        // Randomly add food
        if (Math.random() < 0.3) {
            this.foods.push(Vector2.random(this.width, this.height));
        }

        // Randomly add poison
        if (Math.random() < 0.03) {
            this.poisons.push(Vector2.random(this.width, this.height));
        }

        // Keep food count reasonable
        if (this.foods.length > 120) {
            this.foods.splice(0, this.foods.length - 120);
        }

        if (this.poisons.length > 50) {
            this.poisons.splice(0, this.poisons.length - 50);
        }

        // Reset if all dead
        if (this.agents.length === 0) {
            this.generation++;
            this.cycle = 0;

            // Repopulate with random agents
            for (let i = 0; i < 30; i++) {
                let x = Math.random() * this.width;
                let y = Math.random() * this.height;
                this.agents.push(new Agent(x, y));
                this.totalAgentsCreated++;
            }
        }

        // Update statistics
        this.updateStats();
    }

    updateStats() {
        this.stats.population = this.agents.length;

        if (this.agents.length > 0) {
            let totalAge = 0;
            let totalHealth = 0;
            let maxAge = 0;

            for (let agent of this.agents) {
                totalAge += agent.age;
                totalHealth += agent.health;
                if (agent.age > maxAge) maxAge = agent.age;
            }

            this.stats.avgAge = totalAge / this.agents.length;
            this.stats.avgHealth = totalHealth / this.agents.length;
            this.stats.maxAge = maxAge;
        } else {
            this.stats.avgAge = 0;
            this.stats.avgHealth = 0;
            this.stats.maxAge = 0;
        }

        // Record history every 30 frames
        if (this.cycle % 30 === 0) {
            this.history.population.push(this.stats.population);
            this.history.avgAge.push(this.stats.avgAge);
            this.history.avgHealth.push(this.stats.avgHealth);
            this.history.foodCount.push(this.foods.length);
            this.history.maxAge.push(this.stats.maxAge);

            // Keep history limited
            const maxHistory = 200;
            if (this.history.population.length > maxHistory) {
                this.history.population.shift();
                this.history.avgAge.shift();
                this.history.avgHealth.shift();
                this.history.foodCount.shift();
                this.history.maxAge.shift();
            }
        }
    }

    render(ctx) {
        // Clear
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, this.width, this.height);

        // Draw grid (subtle)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
        ctx.lineWidth = 1;
        for (let i = 0; i < this.width; i += 50) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, this.height);
            ctx.stroke();
        }
        for (let j = 0; j < this.height; j += 50) {
            ctx.beginPath();
            ctx.moveTo(0, j);
            ctx.lineTo(this.width, j);
            ctx.stroke();
        }

        // Draw food (green)
        ctx.fillStyle = '#21ff84';
        for (let food of this.foods) {
            ctx.beginPath();
            ctx.arc(food.x, food.y, 4, 0, Math.PI * 2);
            ctx.fill();

            // Glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#21ff84';
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        // Draw poison (red/purple)
        ctx.fillStyle = '#bc13fe';
        for (let poison of this.poisons) {
            ctx.beginPath();
            ctx.arc(poison.x, poison.y, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.shadowBlur = 10;
            ctx.shadowColor = '#bc13fe';
            ctx.fill();
            ctx.shadowBlur = 0;
        }

        // Draw agents
        for (let agent of this.agents) {
            // Agent body
            const gradient = ctx.createRadialGradient(
                agent.position.x, agent.position.y, 0,
                agent.position.x, agent.position.y, agent.r
            );

            const health = Math.max(0, Math.min(1, agent.health));
            const alpha = 0.5 + (health * 0.5);

            gradient.addColorStop(0, `rgba(${agent.color[0]}, ${agent.color[1]}, ${agent.color[2]}, ${alpha})`);
            gradient.addColorStop(1, `rgba(${agent.color[0]}, ${agent.color[1]}, ${agent.color[2]}, 0)`);

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(agent.position.x, agent.position.y, agent.r, 0, Math.PI * 2);
            ctx.fill();

            // Draw direction indicator
            ctx.strokeStyle = '#00f3ff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(agent.position.x, agent.position.y);
            const angle = Math.atan2(agent.velocity.y, agent.velocity.x);
            const lineLength = agent.r + 5;
            ctx.lineTo(
                agent.position.x + Math.cos(angle) * lineLength,
                agent.position.y + Math.sin(angle) * lineLength
            );
            ctx.stroke();

            // Health bar
            const barWidth = agent.r * 2;
            const barHeight = 2;
            const barY = agent.position.y - agent.r - 5;

            ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.fillRect(agent.position.x - barWidth / 2, barY, barWidth, barHeight);

            ctx.fillStyle = health > 0.5 ? '#21ff84' : '#ff3366';
            ctx.fillRect(agent.position.x - barWidth / 2, barY, barWidth * health, barHeight);
        }
    }
}
