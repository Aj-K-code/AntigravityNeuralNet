import { Vector2 } from './Vector2';
import { NeuralNetwork } from './NeuralNetwork';

export class Agent {
    constructor(x, y, brain) {
        this.position = new Vector2(x, y);
        this.velocity = Vector2.random(1, 1).sub(new Vector2(0.5, 0.5)).mult(5); // Random start vel
        this.acceleration = new Vector2(0, 0);

        this.r = 6;
        this.maxSpeed = 4;
        this.maxForce = 0.2;

        this.health = 1; // 0 to 1
        this.age = 0;

        // Brain
        if (brain) {
            this.brain = brain.copy();
        } else {
            // Inputs: 
            // 1. Vel X, 2. Vel Y, 3. Health, 
            // 4. Nearest Food Dx, 5. Nearest Food Dy, 6. Nearest Food Dist
            // 7. Nearest Poison/Predator Dx, 8. Dy, 9. Dist
            this.brain = new NeuralNetwork(9, 16, 2); // Output: Accel X, Accel Y
        }

        this.color = [
            Math.floor(Math.random() * 100 + 100), // R
            Math.floor(Math.random() * 100 + 155), // G
            255 // B
        ];

        this.dead = false;
    }

    mutate(rate) {
        this.brain.mutate(rate);
    }

    update(width, height) {
        this.velocity.add(this.acceleration);
        this.velocity.limit(this.maxSpeed);
        this.position.add(this.velocity);
        this.acceleration.mult(0); // Reset accel

        // Borders (wrap around)
        if (this.position.x > width) this.position.x = 0;
        if (this.position.x < 0) this.position.x = width;
        if (this.position.y > height) this.position.y = 0;
        if (this.position.y < 0) this.position.y = height;

        // Decay health
        this.health -= 0.003;
        this.age++;

        if (this.health <= 0) {
            this.dead = true;
        }
    }

    think(foods, poisons) {
        // Find nearest food
        let closestFood = null;
        let closestFoodDist = Infinity;
        for (let f of foods) {
            let d = this.position.dist(f);
            if (d < closestFoodDist) {
                closestFoodDist = d;
                closestFood = f;
            }
        }

        // Find nearest poison (or just another agent to avoid? for now let's say poisons)
        let closestPoison = null;
        let closestPoisonDist = Infinity;
        for (let p of poisons) {
            let d = this.position.dist(p);
            if (d < closestPoisonDist) {
                closestPoisonDist = d;
                closestPoison = p;
            }
        }

        let inputs = [];
        // Normalize inputs
        inputs[0] = this.velocity.x / this.maxSpeed;
        inputs[1] = this.velocity.y / this.maxSpeed;
        inputs[2] = this.health;

        if (closestFood) {
            inputs[3] = (closestFood.x - this.position.x) / 500; // Normalize roughly
            inputs[4] = (closestFood.y - this.position.y) / 500;
            inputs[5] = closestFoodDist / 500;
        } else {
            inputs[3] = 0;
            inputs[4] = 0;
            inputs[5] = 1;
        }

        if (closestPoison) {
            inputs[6] = (closestPoison.x - this.position.x) / 500;
            inputs[7] = (closestPoison.y - this.position.y) / 500;
            inputs[8] = closestPoisonDist / 500;
        } else {
            inputs[6] = 0;
            inputs[7] = 0;
            inputs[8] = 1;
        }

        let outputs = this.brain.predict(inputs);

        // Output 0 is turn angle? Or force X? Let's do Force Vector
        // outputs are 0-1. Map to -1 to 1
        let fx = (outputs[0] * 2) - 1;
        let fy = (outputs[1] * 2) - 1;

        let force = new Vector2(fx, fy);
        force.mult(this.maxForce);
        this.applyForce(force);
    }

    applyForce(force) {
        this.acceleration.add(force);
    }

    eat(list, nutrition) {
        for (let i = list.length - 1; i >= 0; i--) {
            let d = this.position.dist(list[i]);
            if (d < this.r + 4) { // 4 is food radius
                list.splice(i, 1);
                this.health += nutrition;
                if (this.health > 1) this.health = 1;
                return true;
            }
        }
        return false;
    }

    reproduce() {
        if (Math.random() < 0.005) { // Small chance per frame if healthy?
            // Or logic controlled by World
        }
    }

    clone() {
        let child = new Agent(this.position.x, this.position.y, this.brain);
        child.mutate(0.1); // 10% mutation rate
        return child;
    }
}
