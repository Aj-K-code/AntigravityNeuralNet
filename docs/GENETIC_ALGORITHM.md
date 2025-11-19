# Genetic Algorithm & Evolutionary Dynamics

## Abstract

This document details the evolutionary mechanisms driving the Neural Evolution Simulator. The system employs a genetic algorithm (GA) to optimize the weights and biases of neural networks over successive generations, mimicking the process of natural selection.

## The Evolutionary Cycle

The simulation follows a continuous evolutionary cycle:

1.  **Initialization**: $P_0$ (Population at Gen 0) created with random genomes.
2.  **Evaluation**: Agents interact with environment; fitness is implicit (survival).
3.  **Selection**: At epoch $T$, a subset $S \subset P$ is selected for reproduction.
4.  **Crossover/Cloning**: Offspring $O$ are generated from $S$.
5.  **Mutation**: Genetic operators apply stochastic changes to $O$.
6.  **Replacement**: New population $P_{t+1}$ is formed.

## Genotype vs. Phenotype

-   **Genotype**: The array of floating-point numbers representing the Neural Network's weights ($W$) and biases ($b$).
    $$ G = \{ w_{1}, w_{2}, ..., w_{n}, b_{1}, ..., b_{m} } $$
    Total parameters $\approx 180$.

-   **Phenotype**: The agent's behavior in the environment (movement patterns, food seeking, poison avoidance).

## Selection Mechanism

We utilize a **Truncation Selection** method combined with **Elitism**.

### Fitness Proxy
Fitness $f(x)$ is not explicitly calculated as a single number but is a composite of:
1.  **Health ($h$)**: Primary survival metric.
2.  **Age ($a$)**: Secondary metric indicating stability.

### Selection Algorithm
At reproduction events (every $N$ cycles):
1.  Sort population $P$ by health $h$ in descending order.
2.  Select top $k\%$ (e.g., 30%) as the mating pool $M$.
3.  $$ M = \{ x \in P \mid \text{rank}(x) \le |P| \cdot k \} $$

## Reproduction & Mutation

Currently, the system uses **Asexual Reproduction** (Cloning) with high mutation rates, which is effective for exploring high-dimensional search spaces without the destructive effects of crossover on specialized neural topologies.

### Mutation Operator
For each gene $g_i$ in the genome $G$:

$$ g'_i = \begin{cases} g_i + \delta & \text{if } r < \mu \\ g_i & \text{otherwise} \end{cases} $$

Where:
-   $r \sim U(0,1)$ is a random uniform variable.
-   $\mu$ is the mutation rate (e.g., 0.1).
-   $\delta$ is the perturbation factor, $\delta \sim U(-0.5, 0.5)$.

### Evolutionary Strategy
This approach effectively implements a parallel **Hill Climbing** or **Random Search** algorithm in the weight space.
-   **Exploration**: High mutation rate ensures the search space is widely traversed.
-   **Exploitation**: Selection pressure removes poor solutions.

## Population Dynamics

The population size $N(t)$ fluctuates based on environmental carrying capacity.

### Carrying Capacity ($K$)
The environment has a soft limit on resources (Food $F$).
$$ \frac{dN}{dt} \approx rN \left(1 - \frac{N}{K}\right) $$
However, in our simulation, $K$ is dynamic based on food spawn rates and agent efficiency.

### Extinction Events
If $N(t) \to 0$, the system detects "Mass Extinction" and triggers a **Reseeding Event**, injecting new random genomes to restart evolution.

## Theoretical Implications

### The Baldwin Effect
We may observe the Baldwin Effect, where learned behaviors (if we added lifetime learning) would eventually become genetically encoded. In our current setup, we observe **Phylogenetic Learning**—knowledge is only stored in the genome.

### Red Queen Hypothesis
"It takes all the running you can do, to keep in the same place."
As agents get better at finding food, the food becomes effectively scarcer (depleted faster). This creates a constant evolutionary pressure even if the environment (spawn rates) remains static.

## Hyperparameters

| Parameter | Value | Description |
|-----------|-------|-------------|
| Mutation Rate ($\mu$) | 0.10 | Probability of a weight changing |
| Perturbation ($\sigma$) | 0.50 | Magnitude of weight change |
| Elite Fraction | 0.30 | Top % allowed to reproduce |
| Health Decay | 0.003 | Metabolic cost per tick |
| Food Value | +0.40 | Energy gain from eating |
| Poison Cost | -0.60 | Energy loss from poison |

---

*This genetic algorithm provides the "spark of life" that transforms a physics simulation into an artificial life experiment.*
