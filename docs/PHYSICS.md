# Physics Engine Documentation

## Overview

The simulation utilizes a custom-built, deterministic 2D physics engine designed specifically for agent-based modeling. Unlike general-purpose physics engines (like Box2D or Matter.js), this engine is optimized for massive numbers of autonomous agents with specific movement characteristics suited for biological simulation.

## Vector Mathematics

The core of the physics engine is the `Vector2` class, which implements Euclidean vector operations in a 2-dimensional space $\mathbb{R}^2$.

### Vector Representation
A vector $\mathbf{v}$ is represented as:
$$ \mathbf{v} = \begin{bmatrix} x \\ y \end{bmatrix} $$

### Fundamental Operations

#### 1. Addition (Motion Integration)
Used for integrating acceleration into velocity, and velocity into position.
$$ \mathbf{v}_{new} = \mathbf{v}_{old} + \mathbf{u} = \begin{bmatrix} v_x + u_x \\ v_y + u_y \end{bmatrix} $$

#### 2. Scalar Multiplication (Scaling)
Used for friction, speed limiting, and force scaling.
$$ k\mathbf{v} = \begin{bmatrix} k \cdot v_x \\ k \cdot v_y \end{bmatrix} $$

#### 3. Magnitude (Euclidean Norm)
Calculates the length of the vector (speed or distance).
$$ \|\mathbf{v}\| = \sqrt{v_x^2 + v_y^2} $$

#### 4. Normalization (Unit Vector)
Preserves direction while setting magnitude to 1. Essential for direction-only calculations.
$$ \hat{\mathbf{v}} = \frac{\mathbf{v}}{\|\mathbf{v}\|} = \begin{bmatrix} \frac{v_x}{\|\mathbf{v}\|} \\ \frac{v_y}{\|\mathbf{v}\|} \end{bmatrix} $$

## Motion Dynamics

The simulation implements semi-implicit Euler integration (also known as symplectic Euler), which offers better energy conservation properties than explicit Euler for orbital or oscillatory systems, though our agents are driven by internal forces.

### Integration Steps

For each time step $\Delta t$ (assumed to be 1.0 for frame-based simulation):

1.  **Force Accumulation**:
    $$ \mathbf{a} = \sum \mathbf{F}_i / m $$
    (Mass $m$ is assumed to be 1.0 for all agents)

2.  **Velocity Update**:
    $$ \mathbf{v}_{t+1} = \mathbf{v}_t + \mathbf{a}_t \cdot \Delta t $$

3.  **Speed Limiting**:
    $$ \text{if } \|\mathbf{v}_{t+1}\| > v_{max} \text{ then } \mathbf{v}_{t+1} = v_{max} \cdot \hat{\mathbf{v}}_{t+1} $$

4.  **Position Update**:
    $$ \mathbf{p}_{t+1} = \mathbf{p}_t + \mathbf{v}_{t+1} \cdot \Delta t $$

5.  **Acceleration Reset**:
    $$ \mathbf{a}_{t+1} = \mathbf{0} $$

## Topology

The simulation world exists on a **Toroidal Topology**. This means the space is continuous and wraps around the edges.

Mathematically, the position space is defined as a quotient space $\mathbb{R}^2 / L\mathbb{Z}^2$ where $L$ is the dimension of the world.

Implementation:
$$ x_{wrapped} = x \pmod{W} $$
$$ y_{wrapped} = y \pmod{H} $$

(Note: In code, we handle negative coordinates explicitly to ensure correct wrapping behavior).

## Collision Detection

We utilize a spatial hashing approach (implicitly via simple iteration for current scale, but adaptable) or simple $O(n \cdot m)$ broad-phase check for food consumption where $n$ is agents and $m$ is food particles.

### Circle-Point Collision
Agents are modeled as circles with radius $r$. Food/Poison are modeled as points (or small circles).

Condition for collision:
$$ \|\mathbf{p}_{agent} - \mathbf{p}_{target}\| < r_{agent} + r_{target} $$

To avoid the computationally expensive square root operation ($\sqrt{x}$), we often compare squared distances:
$$ \|\mathbf{d}\|^2 < (r_{agent} + r_{target})^2 $$

## Steering Behaviors

The agents do not simply move randomly; they apply **Steering Forces** determined by their neural networks.

$$ \mathbf{F}_{steer} = \text{NeuralNet}(\text{Inputs}) $$

This force is clamped to a maximum force capability:
$$ \|\mathbf{F}_{steer}\| \le F_{max} $$

This models the physical limitations of the organism's musculature or propulsion system.

## Thermodynamics & Energy

The system implements a simplified thermodynamic model:

1.  **Energy Intake**: Consuming food adds $\Delta E_{food}$
2.  **Metabolic Cost**: Existence consumes energy at rate $E_{decay}$ per tick.
3.  **Movement Cost**: (Optional extension) $E_{move} \propto \|\mathbf{v}\|^2$ or $\|\mathbf{a}\|$

$$ E_{t+1} = E_t - E_{decay} + \sum E_{intake} $$

When $E \le 0$, the agent undergoes "entropic dissolution" (death).

---

*This physics engine provides the substrate upon which evolutionary strategies are tested. Its deterministic nature ensures that agent performance is a result of behavior, not random physics glitches.*
