# University Tech Conference Planning – AI Search Algorithms Visualizer
![alt text](<Screenshot from 2025-10-11 12-58-32.png>)

### Overview  
This project is an **interactive React-based visualization tool** that simulates the process of **planning a university tech conference** using **AI Search Algorithms**.  
Each node in the graph represents a specific **task** (e.g., “Form Committee,” “Book Hall,” “Invite Speakers”), and each edge represents the **time cost (in days)** between tasks.  
The system compares various **uninformed** and **informed** search algorithms to find the **most efficient path** to complete the event — either a **Physical Conference** or a **Virtual Conference**.

---

## Features

- **Graph Visualization**  
  Interactive canvas showing all planning tasks as nodes and dependencies as edges.  
  - Start node: *Start Planning*  
  - Two goal nodes: *Virtual Conference* and *Physical Conference*

- **Search Algorithms Implemented**
  - **Uninformed Search:**  
    BFS, DFS, DLS, IDS, Bidirectional, Uniform Cost Search (UCS)
  - **Informed Search:**  
    Greedy Best-First Search, A* Search

- **Algorithm Comparison Table**
  Automatically displays performance results after running algorithms:  
  - Execution Time (ms)  
  - Nodes Expanded  
  - Path Length  
  - Total Cost (days)  
  - Goal Reached  

- **Dynamic Visualization**
  - Animated node exploration and path discovery  
  - Color-coded node types:
    - 🔵 Start Node  
    - 🔴 Goal Nodes  
    - 🟡 Visited Nodes  
    - 🟢 Final Path  

- **Realistic Event Planning Simulation**
  Models 21 tasks and 32 dependencies, with varying time costs to reflect real-world project planning.

---

## Algorithms Explained

| Algorithm | Type | Description |
|------------|------|-------------|
| **BFS** | Uninformed | Explores level by level; guarantees shortest path in unweighted graphs. |
| **DFS** | Uninformed | Explores deeply first; not guaranteed optimal. |
| **DLS** | Uninformed | DFS with depth restriction to prevent infinite loops. |
| **IDS** | Uninformed | Repeated DLS with increasing depth; combines BFS optimality and DFS efficiency. |
| **Bidirectional** | Uninformed | Searches from start and goal simultaneously; meets in middle. |
| **UCS** | Uninformed | Expands lowest cost path first; guarantees optimal solution for weighted graphs. |
| **Greedy Best-First** | Informed | Chooses next node based only on heuristic (estimated remaining cost); fast but not always optimal. |
| **A\*** | Informed | Combines actual cost (g) and heuristic (h); guarantees optimal solution when heuristic is admissible. |

---

## Visual Output Example

After running an algorithm:
- Nodes light up in sequence as they are **visited**.  
- The **final path** to the chosen goal (Virtual or Physical Conference) is highlighted in green.  
- A **performance summary** table is generated below the canvas.

---

## Installation & Setup

### Clone the repository
```bash
git clone https://github.com/<your-username>/event-planning-search.git
cd event-planning-search
```

### Install dependencies
```bash
npm install
```

### Start the development server
```bash
npm start
```
Then open http://localhost:3000 in your browser.

## Usage

- Select a search algorithm from the dropdown list.

- Click “Run Search” to visualize how the algorithm explores the planning graph.

- Watch as nodes are visited and the optimal path is highlighted.

- Review the execution time, total cost, and goal node in the results section.

- Compare all algorithms in the performance table below.

