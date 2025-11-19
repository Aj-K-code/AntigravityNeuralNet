# Contributing to Neural Evolution Simulator

First off, thank you for considering contributing to this project! It's people like you that make the open source community such an amazing place to learn, inspire, and create.

## 🔬 Research-Oriented Contributions

This project is not just a web app; it's a scientific simulation. We highly value contributions that:

1.  **Improve Performance**: Optimization of the physics engine or neural network calculations (O(n) improvements).
2.  **Enhance Intelligence**: New neural architectures (RNNs, LSTMs) or learning algorithms.
3.  **Expand Dynamics**: New environmental factors, speciation mechanics, or multi-agent interactions.

## 🛠 Development Workflow

1.  **Fork** the repository.
2.  **Clone** your fork: `git clone https://github.com/your-username/evo-sim.git`
3.  **Create a branch**: `git checkout -b feature/amazing-feature`
4.  **Commit** your changes: `git commit -m 'Add some amazing feature'`
5.  **Push** to the branch: `git push origin feature/amazing-feature`
6.  **Open a Pull Request**.

## 📐 Coding Standards

### Mathematical Rigor
-   Variable names involving physics or math should follow standard notation where possible (e.g., `v` for velocity, `F` for force).
-   Comments should explain the *why* (the formula used), not just the *how*.

### Architecture
-   **Simulation Logic** (`src/simulation/`) must remain decoupled from **UI Rendering** (`src/components/`).
-   The `World` class should be the only bridge between the data model and the React view layer.

### Performance
-   Avoid memory leaks. Agents are created and destroyed frequently; ensure references are cleaned up.
-   Minimize object creation in the main loop (`update()` methods). Reuse vectors where possible.

## 🧪 Testing

We encourage Test Driven Development (TDD) for the core mathematical components.

```bash
# Run tests (if configured)
npm test
```

## 📝 License

By contributing, you agree that your contributions will be licensed under its MIT License.
