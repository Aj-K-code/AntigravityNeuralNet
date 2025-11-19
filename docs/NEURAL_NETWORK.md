# Neural Network Architecture Documentation

## Overview

Each agent in the simulation possesses a feedforward neural network that serves as its "brain." This network processes environmental inputs and produces movement decisions in real-time.

## Network Structure

```
Input Layer (9 neurons)
       ↓
Hidden Layer (16 neurons)
       ↓
Output Layer (2 neurons)
```

## Detailed Input Neurons

### 1. Velocity X (Normalized)
- **Range**: -1 to 1
- **Calculation**: `agent.velocity.x / agent.maxSpeed`
- **Purpose**: Self-awareness of horizontal movement direction and speed

### 2. Velocity Y (Normalized)
- **Range**: -1 to 1
- **Calculation**: `agent.velocity.y / agent.maxSpeed`
- **Purpose**: Self-awareness of vertical movement direction and speed

### 3. Current Health
- **Range**: 0 to 1
- **Calculation**: Direct health value
- **Purpose**: Internal state awareness, survival instinct

### 4. Nearest Food Delta X
- **Range**: Approximately -1 to 1 (normalized by 500)
- **Calculation**: `(closestFood.x - agent.position.x) / 500`
- **Purpose**: Horizontal direction to nearest food source

### 5. Nearest Food Delta Y
- **Range**: Approximately -1 to 1 (normalized by 500)
- **Calculation**: `(closestFood.y - agent.position.y) / 500`
- **Purpose**: Vertical direction to nearest food source

### 6. Nearest Food Distance
- **Range**: 0 to 1+ (normalized by 500)
- **Calculation**: `distance(agent.position, closestFood) / 500`
- **Purpose**: Proximity awareness to food

### 7. Nearest Poison Delta X
- **Range**: Approximately -1 to 1 (normalized by 500)
- **Calculation**: `(closestPoison.x - agent.position.x) / 500`
- **Purpose**: Horizontal direction to nearest threat

### 8. Nearest Poison Delta Y
- **Range**: Approximately -1 to 1 (normalized by 500)
- **Calculation**: `(closestPoison.y - agent.position.y) / 500`
- **Purpose**: Vertical direction to nearest threat

### 9. Nearest Poison Distance
- **Range**: 0 to 1+ (normalized by 500)
- **Calculation**: `distance(agent.position, closestPoison) / 500`
- **Purpose**: Threat proximity awareness

## Hidden Layer

- **Size**: 16 neurons
- **Activation Function**: Sigmoid
- **Purpose**: Feature extraction and complex pattern recognition
- **Weights**: Randomly initialized between -1 and 1

### Sigmoid Activation Function

```javascript
sigmoid(x) = 1 / (1 + e^(-x))
```

**Properties:**
- Maps any input to range (0, 1)
- Smooth, differentiable curve
- Non-linear transformation enables complex decision boundaries

## Output Layer

- **Size**: 2 neurons
- **Activation Function**: Sigmoid
- **Range**: 0 to 1 (remapped to -1 to 1 for force application)

### 1. Force X
- **Raw Output**: 0 to 1
- **Mapped To**: -1 to 1 via `(output * 2) - 1`
- **Applied As**: Horizontal force component
- **Max Magnitude**: `agent.maxForce` (0.2)

### 2. Force Y
- **Raw Output**: 0 to 1
- **Mapped To**: -1 to 1 via `(output * 2) - 1`
- **Applied As**: Vertical force component
- **Max Magnitude**: `agent.maxForce` (0.2)

## Forward Propagation

### Step 1: Input to Hidden

```javascript
hidden = weightsIH × inputs + biasH
hidden = sigmoid(hidden)
```

**Matrix Dimensions:**
- `weightsIH`: 16 × 9
- `inputs`: 9 × 1
- `biasH`: 16 × 1
- `hidden`: 16 × 1

### Step 2: Hidden to Output

```javascript
output = weightsHO × hidden + biasO
output = sigmoid(output)
```

**Matrix Dimensions:**
- `weightsHO`: 2 × 16
- `hidden`: 16 × 1
- `biasO`: 2 × 1
- `output`: 2 × 1

## Weight and Bias Management

### Initialization
- All weights: Random values between -1 and 1
- All biases: Random values between -1 and 1

### Mutation
When an agent reproduces, its offspring's network undergoes mutation:

```javascript
mutateFunc(weight) {
  if (random() < mutationRate) {
    return weight + (random() * 2 - 1) * 0.5;
  }
  return weight;
}
```

**Parameters:**
- `mutationRate`: 0.1 (10% of weights mutate)
- `mutationAmount`: ±0.5 maximum change
- **Applied to**: All weights in both matrices AND all biases

## Decision Making Process

1. **Perception**: Agent scans environment for nearest food and poison
2. **Normalization**: All inputs scaled to appropriate ranges
3. **Forward Pass**: Inputs propagate through network
4. **Output Interpretation**: 2 output values become force vector
5. **Force Application**: Force added to agent's acceleration
6. **Physics Update**: Acceleration → Velocity → Position

## Learning Mechanism

This is **neuroevolution**, not backpropagation:

### No Gradient Descent
- Weights are NOT updated via gradient descent
- No loss function calculation
- No backpropagation

### Pure Evolution
- **Selection**: Agents with higher health more likely to reproduce
- **Reproduction**: Parent's network is copied ("cloned")
- **Mutation**: Child's weights randomly perturbed
- **Natural Selection**: Poor performers die out

### Fitness Function
Implicit fitness based on:
- Survival time (age)
- Health maintenance
- Ability to find food
- Ability to avoid poison

## Mathematical Details

### Matrix Multiplication

For matrix A (m × n) and matrix B (n × p):
Result C (m × p)

```
C[i][j] = Σ(k=0 to n-1) A[i][k] * B[k][j]
```

### Sigmoid Derivative (for reference)
Although not used in this evolution-based system:

```
σ'(x) = σ(x) * (1 - σ(x))
```

## Performance Characteristics

### Computational Complexity
- **Forward Pass**: O(n²) where n is network size
- **Per Agent Per Frame**: ~1,800 FLOPS (approx.)
  - Input→Hidden: 9 × 16 = 144 multiplications
  - Hidden activation: 16 operations
  - Hidden→Output: 16 × 2 = 32 multiplications
  - Output activation: 2 operations

### Optimization Opportunities
- **Batch Processing**: Could process multiple agents in parallel
- **WebGL Acceleration**: GPU compute for matrix operations
- **WASM**: Compile-to-WebAssembly for faster execution
- **Worker Threads**: Offscreen canvas rendering

## Comparative Analysis

### vs. Backpropagation
| Aspect | Neuroevolution | Backpropagation |
|--------|----------------|-----------------|
| Learning Signal | Survival/Fitness | Loss Gradient |
| Update Method | Mutation | Weight Adjustment |
| Exploration | Random (genetic drift) | Local (gradient) |
| Sample Efficiency | Low (many generations) | High (per example) |
| Credit Assignment | Indirect (lifetime) | Direct (per decision) |

### vs. Reinforcement Learning (Q-Learning, Policy Gradient)
| Aspect | Neuroevolution | RL |
|--------|----------------|-----|
| Reward Signal | Sparse (death/survival) | Dense (per action) |
| Temporal Credit | Generational | Step-by-step |
| Exploration Strategy | Mutation | ε-greedy / Entropy |
| Off-Policy Learning | No | Yes (Q-Learning) |
| Sample Reuse | No | Yes (replay buffer) |

## Advanced Concepts

### Potential Extensions

#### 1. NEAT (NeuroEvolution of Augmenting Topologies)
- Evolve network structure, not just weights
- Add/remove neurons and connections
- Track innovation numbers for crossover

#### 2. HyperNEAT
- Indirect encoding via CPPN
- Regular spatial patterns
- Scalable to larger networks

#### 3. ES (Evolution Strategies)
- Use population gradient
- CMA-ES for better exploration
- Adaptive mutation rates

#### 4. Novelty Search
- Reward novel behaviors, not fitness
- Explore behavior space
- Escape local optima

## Debugging and Visualization

### Inspecting Network Weights

```javascript
// View weights from input to hidden
console.log(agent.brain.weightsIH.data);

// View weights from hidden to output
console.log(agent.brain.weightsHO.data);

// View biases
console.log(agent.brain.biasH.data);
console.log(agent.brain.biasO.data);
```

### Tracking Decision Making

Add logging to the `think()` method in Agent.js:

```javascript
let outputs = this.brain.predict(inputs);
console.log('Inputs:', inputs);
console.log('Outputs:', outputs);
console.log('Force:', { fx, fy });
```

## Research Questions

1. **Optimal Hidden Layer Size**: Does 16 neurons provide sufficient capacity?
2. **Multiple Hidden Layers**: Would deeper networks evolve better strategies?
3. **Alternative Activations**: ReLU vs. Sigmoid vs. Tanh performance?
4. **Weight Initialization**: Does Xavier/He initialization help evolution?
5. **Mutation Schedules**: Should mutation rate decay over generations?

---

This neural network is the foundation of agent intelligence. Understanding its structure and function is key to optimizing the simulation and exploring emergent behaviors.
