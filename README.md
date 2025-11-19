# 🧠 Neural Evolution Simulator

An advanced evolutionary neural network simulation that demonstrates artificial intelligence, machine learning, and genetic algorithms in real-time. Watch autonomous agents learn to survive through natural selection, powered by custom-built neural networks and physics engines.

![Neural Evolution Simulator](https://img.shields.io/badge/AI-Neural_Networks-00f3ff) ![Status](https://img.shields.io/badge/Status-Active-21ff84) ![Complexity](https://img.shields.io/badge/Complexity-High-bc13fe)

## 🎯 Overview

This project is a comprehensive demonstration of:

- **Artificial Intelligence**: Custom neural networks (9→16→2 architecture)
- **Evolutionary Algorithms**: Genetic algorithms with mutation and natural selection
- **Physics Simulation**: Custom 2D vector-based physics engine
- **Real-time Visualization**: Canvas rendering with advanced visual effects
- **Data Science**: Live statistics tracking and historical data analysis
- **Complex Systems**: Emergent behaviors from simple rules

## 🚀 Features

### Core Simulation
- **Autonomous Agents**: Each agent has its own neural network "brain"
- **Neural Network Architecture**: 9 input neurons, 16 hidden neurons, 2 output neurons
- **Survival Mechanics**: Agents must find food while avoiding poison
- **Health System**: Dynamic health that depletes over time
- **Evolution**: Successful agents reproduce with genetic mutation
- **Natural Selection**: Only the fittest agents survive and pass on their genes

### Advanced Systems
- **Custom Neural Network**: Built from scratch with matrix mathematics
- **Physics Engine**: Vector-based movement with velocity, acceleration, and force
- **Genetic Algorithm**: Mutation rates, fitness selection, and reproduction
- **Population Dynamics**: Birth/death tracking, generation counter, age tracking

### Visualization & UI
- **Real-time Canvas Rendering**: 60 FPS simulation with visual effects
- **Glassmorphism Design**: Modern UI with backdrop blur and transparency
- **Live Charts**: Population, health, age, and resource tracking over time
- **Gradient Effects**: Radial gradients, glow effects, and shadows
- **Responsive Layout**: Adapts to different screen sizes

### Interactive Controls
- **Play/Pause**: Control simulation execution
- **Speed Control**: Adjust simulation speed from 0.25x to 5x
- **Reset**: Start fresh with new population
- **Manual Population**: Add agents, food, or poison on demand
- **Real-time Stats**: Live updating dashboard with key metrics

## 📊 Technical Architecture

### Neural Network Implementation

```javascript
// Input Neurons (9):
1. Velocity X (normalized)
2. Velocity Y (normalized)
3. Current Health (0-1)
4. Nearest Food Delta X
5. Nearest Food Delta Y
6. Nearest Food Distance
7. Nearest Poison/Threat Delta X
8. Nearest Poison/Threat Delta Y
9. Nearest Poison/Threat Distance

// Hidden Layer: 16 neurons with sigmoid activation

// Output Neurons (2):
1. Force X (steering)
2. Force Y (steering)
```

### Agent Decision Making

Each agent:
1. **Perceives** its environment (food, poison, own state)
2. **Processes** inputs through its neural network
3. **Decides** on movement forces based on network output
4. **Acts** by applying forces to its physics body
5. **Learns** (evolves) through natural selection over generations

### Genetic Algorithm

1. **Selection**: Top 30% of healthiest agents selected for reproduction
2. **Reproduction**: Selected agents clone themselves
3. **Mutation**: 10% mutation rate applied to neural network weights
4. **Survival of the Fittest**: Unhealthy agents die, creating selection pressure

### Physics System

- **Vector2 Class**: 2D vector mathematics (add, subtract, multiply, normalize, limit)
- **Forces**: Acceleration-based movement system
- **Boundary Wrapping**: Toroidal topology (agents wrap around edges)
- **Collision Detection**: Distance-based eating mechanics

## 🎨 Visual Design

### Color Palette
- **Primary Accent**: `#00f3ff` (Cyan) - Agents, primary UI
- **Secondary Accent**: `#bc13fe` (Purple) - Poison, charts
- **Tertiary Accent**: `#21ff84` (Green) - Food, health indicators
- **Background**: `#050505` - Deep black
- **Glass Elements**: `rgba(10, 10, 10, 0.7)` with backdrop blur

### Animation Effects
- Radial gradients on agents based on health
- Glow effects on food and poison
- Smooth transitions and hover states
- Animated background gradients
- Real-time chart rendering with gradient fills

## 📈 Statistics Tracked

- **Population**: Current number of living agents
- **Average Health**: Mean health across all agents
- **Average Age**: Mean age in simulation frames
- **Maximum Age**: Oldest agent's age
- **Food Eaten**: Cumulative food consumption
- **Poison Consumed**: Cumulative poison consumption
- **Births**: Total reproduction events
- **Deaths**: Total agent deaths
- **Generation**: Current evolutionary generation
- **Cycle**: Frame counter within current generation

## 🛠️ Technology Stack

- **React 18**: Component-based UI architecture
- **JavaScript (ES6+)**: Modern JavaScript features
- **HTML5 Canvas**: High-performance 2D rendering
- **CSS3**: Advanced styling with animations and glassmorphism
- **Vite**: Fast build tool and dev server
- **Lucide React**: Premium icon library
- **Custom Neural Network**: No ML libraries - built from scratch
- **Custom Physics Engine**: No physics libraries - vector math from scratch

## 💻 Installation & Usage

### Prerequisites
- Node.js 16+ and npm

### Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Controls

- **Play/Pause Button**: Toggle simulation execution
- **Reset Button**: Restart with new random population
- **Speed Controls**: Adjust from 0.25x to 5x speed
- **Add 10 Agents**: Manually add agents to population
- **Add 20 Food**: Increase food supply
- **Add 10 Poison**: Increase danger level

## 🧪 Experimentation Ideas

1. **Adjust Mutation Rate**: Modify the 0.1 mutation rate in `Agent.js`
2. **Change Network Architecture**: Modify hidden layer size or add layers
3. **Tune Health Decay**: Adjust the 0.003 health decay rate
4. **Modify Reproduction**: Change the 0.005 reproduction probability
5. **Alter Food/Poison Values**: Change nutrition values (+0.4 food, -0.6 poison)
6. **Population Size**: Test with different starting populations
7. **Environmental Changes**: Dynamically add/remove resources

## 📚 Learning Opportunities

This project demonstrates:

### Computer Science
- Object-oriented programming
- Data structures (arrays, matrices)
- Algorithm design and implementation
- Performance optimization

### Artificial Intelligence
- Neural network architecture
- Forward propagation
- Activation functions (sigmoid)
- Weight and bias management

### Machine Learning
- Genetic algorithms
- Natural selection
- Fitness functions
- Mutation and crossover (reproduction)

### Data Science
- Real-time data collection
- Statistical analysis (mean, max)
- Time series visualization
- Population dynamics

### Physics & Mathematics
- 2D vector mathematics
- Force-based physics
- Velocity and acceleration
- Normalization and limiting

### Software Engineering
- Component architecture
- State management
- Real-time rendering
- Performance considerations

## 🎓 Educational Value

This simulation is ideal for:

- **PhD/Doctorate Researchers**: Study emergent behaviors and complex systems
- **Data Scientists**: Analyze evolutionary dynamics and population statistics
- **AI/ML Engineers**: Understand neural networks from first principles
- **Computer Science Students**: Learn practical implementations of theory
- **Finance Professionals**: Observe market-like dynamics and adaptation
- **Healthcare Researchers**: Model population health dynamics
- **Economics Students**: Study resource allocation and survival strategies

## 🔬 Research Questions to Explore

1. How does mutation rate affect evolutionary speed?
2. What network architectures perform best?
3. How do resource availability patterns affect population stability?
4. Can cooperative behaviors emerge?
5. What is the relationship between population size and genetic diversity?
6. How does environmental pressure affect agent behavior?
7. Can we observe speciation or niche differentiation?

## 🚧 Future Enhancements

- **Multi-species**: Different agent types with different goals
- **Sexual Reproduction**: Crossover between parent neural networks
- **Vision System**: Ray-casting for more realistic perception
- **Predator-Prey**: Hunting behaviors and defensive strategies
- **Training Mode**: Supervised learning alongside evolution
- **Save/Load**: Export best performing neural networks
- **3D Visualization**: Three.js upgrade for 3D environments
- **WebGL Rendering**: GPU-accelerated particle systems
- **Audio Feedback**: Sonification of population dynamics

## 📄 License

MIT License - Feel free to use, modify, and learn from this code.

## 🙏 Acknowledgments

Inspired by:
- Daniel Shiffman's Nature of Code
- Evolutionary algorithm research
- Neuroevolution research (NEAT, HyperNEAT)
- Artificial life simulations

---

**Built with ❤️ and neural networks**

Enjoy watching intelligence emerge from simple rules!
