import React, { useState, useRef, useEffect } from 'react';
import { Play, Info, Settings, Clock, TrendingUp } from 'lucide-react';

const EventPlanningSearch = () => {
  const [nodes, setNodes] = useState([
  // Level 0
  { id: 'start', x: 700, y: 60, label: 'Start Planning', type: 'start', heuristic: 18 },
  
  // Level 1
  { id: 'committee', x: 1000, y: 160, label: 'Form Committee', type: 'normal', heuristic: 16 },
  { id: 'topics', x: 400, y: 160, label: 'Define Topics', type: 'normal', heuristic: 15 },
  
  // Level 2
  { id: 'sponsors', x: 550, y: 270, label: 'Secure Sponsors', type: 'normal', heuristic: 13 },
  { id: 'proposal', x: 700, y: 240, label: 'Submit Proposal', type: 'normal', heuristic: 14 },
  
  // Level 3
  { id: 'budget', x: 700, y: 360, label: 'Approve Budget', type: 'normal', heuristic: 12 },
  
  // Level 4 (Diverging paths)
  { id: 'venue', x: 550, y: 470, label: 'Book Hall', type: 'normal', heuristic: 10 },
  { id: 'platform', x: 250, y: 470, label: 'Setup Platform', type: 'normal', heuristic: 12 },
  { id: 'speakers', x: 400, y: 470, label: 'Invite & Confirm Speakers', type: 'normal', heuristic: 10 },

  // Level 5
  { id: 'av', x: 850, y: 590, label: 'Book AV Equipment', type: 'normal', heuristic: 9 },
  { id: 'catering', x: 980, y: 590, label: 'Book Catering', type: 'normal', heuristic: 10 },
  { id: 'transport', x: 1180, y: 590, label: 'Arrange Transport', type: 'normal', heuristic: 8 },
  
  // Level 6
  { id: 'agenda', x: 450, y: 710, label: 'Finalize Agenda', type: 'normal', heuristic: 8 },
  { id: 'materials', x: 650, y: 710, label: 'Print Materials', type: 'normal', heuristic: 7 },
  
  // Level 7
  { id: 'registration', x: 250, y: 830, label: 'Website & Registration', type: 'normal', heuristic: 3 },
  { id: 'promotion', x: 550, y: 830, label: 'Social Media Campaign', type: 'normal', heuristic: 6 },
  { id: 'volunteers', x: 1100, y: 830, label: 'Brief Volunteers', type: 'normal', heuristic: 7 },
  
  // Level 8
  { id: 'rehearsal', x: 1050, y: 950, label: 'Tech Rehearsal', type: 'normal', heuristic: 6 },
  { id: 'setup', x: 850, y: 950, label: 'Setup Day', type: 'normal', heuristic: 1 },
  
  // Level 9 - Goals
  { id: 'goal_virtual', x: 180, y: 1070, label: 'Virtual Conference', type: 'goal', heuristic: 0 },
  { id: 'goal_physical', x: 850, y: 1070, label: 'Physical Conference', type: 'goal', heuristic: 0 }
]);

  const [edges, setEdges] = useState([
    // ========== PHASE 1: PLANNING ==========
    { from: 'start', to: 'topics', cost: 3 },
    { from: 'start', to: 'committee', cost: 2 },
    { from: 'topics', to: 'proposal', cost: 2 },
    { from: 'committee', to: 'proposal', cost: 3 },
    { from: 'committee', to: 'topics', cost: 1 },
    { from: 'topics', to: 'sponsors', cost: 4 },  
    
    // ========== PHASE 2: BUDGET ==========
    { from: 'proposal', to: 'budget', cost: 4 },
    { from: 'sponsors', to: 'proposal', cost: 3 },
    { from: 'sponsors', to: 'budget', cost: 3 },  
    
    // ========== PHASE 3: CRITICAL RESOURCES ==========
    { from: 'budget', to: 'venue', cost: 5 },
    { from: 'venue', to: 'speakers', cost: 6 },
    
    { from: 'topics', to: 'platform', cost: 2 },
    { from: 'budget', to: 'platform', cost: 2 },
    { from: 'platform', to: 'speakers', cost: 4 },
    
    // ========== PHASE 4: SUPPORTING RESOURCES ==========
    { from: 'budget', to: 'catering', cost: 4 },
    { from: 'budget', to: 'transport', cost: 3 },
    { from: 'venue', to: 'av', cost: 2 },
    { from: 'catering', to: 'volunteers', cost: 2 },
    
    // ========== PHASE 5: CONTENT FINALIZATION ==========
    { from: 'speakers', to: 'agenda', cost: 3 },
    { from: 'agenda', to: 'materials', cost: 2 },
    { from: 'agenda', to: 'promotion', cost: 2 },
    { from: 'agenda', to: 'registration', cost: 3 },
    
    // ========== PHASE 6: REGISTRATION & MARKETING ==========
    { from: 'registration', to: 'promotion', cost: 2 },
    { from: 'registration', to: 'goal_virtual', cost: 3 },
    
     // ========== PHASE 7: VOLUNTEER COORDINATION ==========
    { from: 'materials', to: 'volunteers', cost: 4 },
    { from: 'promotion', to: 'volunteers', cost: 3 },
    { from: 'transport', to: 'volunteers', cost: 2 },
    
    // ========== PHASE 8: REHEARSAL ==========
    { from: 'venue', to: 'rehearsal', cost: 3 },
    { from: 'av', to: 'rehearsal', cost: 3 },
    
    // ========== PHASE 9: SETUP ==========
    { from: 'rehearsal', to: 'setup', cost: 4 },
    { from: 'materials', to: 'setup', cost: 4 },
    { from: 'volunteers', to: 'setup', cost: 3 },
    
    // ========== PHASE 10: GOALS ==========
    { from: 'setup', to: 'goal_physical', cost: 1 },
  ]);

  const [algorithm, setAlgorithm] = useState('bfs');
  const [searchResult, setSearchResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [pathNodes, setPathNodes] = useState([]);
  const [showInfo, setShowInfo] = useState(true);
  const [allResults, setAllResults] = useState([]);

  const canvasRef = useRef(null);

  const getNeighbors = (nodeId) => {
    return edges
      .filter(e => e.from === nodeId)
      .map(e => ({ id: e.to, cost: e.cost }));
  };

  const reconstructPath = (cameFrom, current) => {
    const path = [current];
    while (cameFrom[current]) {
      current = cameFrom[current];
      path.unshift(current);
    }
    return path;
  };

  const bfs = () => {
    const queue = ['start'];
    const visited = new Set(['start']);
    const cameFrom = {};
    const visitOrder = ['start'];

    while (queue.length > 0) {
      const current = queue.shift();
      
      if (current === 'goal_physical' || current === 'goal_virtual') {
        return {
          path: reconstructPath(cameFrom, current),
          visited: visitOrder,
          cost: calculatePathCost(reconstructPath(cameFrom, current)),
          nodesExpanded: visitOrder.length,
          goalReached: current
        };
      }

      for (const neighbor of getNeighbors(current)) {
        if (!visited.has(neighbor.id)) {
          visited.add(neighbor.id);
          visitOrder.push(neighbor.id);
          cameFrom[neighbor.id] = current;
          queue.push(neighbor.id);
        }
      }
    }
    return null;
  };

  const dfs = () => {
    const stack = ['start'];
    const visited = new Set();
    const cameFrom = {};
    const visitOrder = [];

    while (stack.length > 0) {
      const current = stack.pop();
      if (visited.has(current)) continue;
      
      visited.add(current);
      visitOrder.push(current);

      if (current === 'goal_physical' || current === 'goal_virtual') {
        return {
          path: reconstructPath(cameFrom, current),
          visited: visitOrder,
          cost: calculatePathCost(reconstructPath(cameFrom, current)),
          nodesExpanded: visitOrder.length,
          goalReached: current
        };
      }

      const neighbors = getNeighbors(current);
      for (let i = neighbors.length - 1; i >= 0; i--) {
        const neighbor = neighbors[i];
        if (!visited.has(neighbor.id)) {
          cameFrom[neighbor.id] = current;
          stack.push(neighbor.id);
        }
      }
    }
    return null;
  };

  const ucs = () => {
    const pq = [{ id: 'start', cost: 0 }];
    const visited = new Set();
    const cameFrom = {};
    const costSoFar = { start: 0 };
    const visitOrder = [];

    while (pq.length > 0) {
      pq.sort((a, b) => a.cost - b.cost);
      const current = pq.shift();
      const currentId = current.id;
      const currentCost = current.cost;

      if (visited.has(currentId)) continue;
      
      visited.add(currentId);
      visitOrder.push(currentId);

      if (currentId === 'goal_physical' || currentId === 'goal_virtual') {
        return {
          path: reconstructPath(cameFrom, currentId),
          visited: visitOrder,
          cost: currentCost,
          nodesExpanded: visitOrder.length,
          goalReached: currentId
        };
      }

      for (const neighbor of getNeighbors(currentId)) {
        const newCost = currentCost + neighbor.cost;
        if (!costSoFar[neighbor.id] || newCost < costSoFar[neighbor.id]) {
          costSoFar[neighbor.id] = newCost;
          cameFrom[neighbor.id] = currentId;
          pq.push({ id: neighbor.id, cost: newCost });
        }
      }
    }
    return null;
  };

  const dls = (depthLimit = 6) => {
    const visitOrder = [];
    
    const recursiveDLS = (node, depth, visited, cameFrom) => {
      if (depth > depthLimit) return null;
      
      visited.add(node);
      visitOrder.push(node);

      if (node === 'goal_physical' || node === 'goal_virtual') {
        return {
          path: reconstructPath(cameFrom, node),
          visited: visitOrder,
          cost: calculatePathCost(reconstructPath(cameFrom, node)),
          nodesExpanded: visitOrder.length,
          depthLimit: depthLimit,
          goalReached: node
        };
      }

      for (const neighbor of getNeighbors(node)) {
        if (!visited.has(neighbor.id)) {
          cameFrom[neighbor.id] = node;
          const result = recursiveDLS(neighbor.id, depth + 1, new Set(visited), {...cameFrom});
          if (result) return result;
        }
      }
      return null;
    };

    return recursiveDLS('start', 0, new Set(), {});
  };

  const ids = () => {
    let allVisited = [];
    
    for (let depth = 0; depth < 15; depth++) {
      const visitOrder = [];
      
      const recursiveDLS = (node, currentDepth, visited, cameFrom) => {
        if (currentDepth > depth) return null;
        
        visited.add(node);
        visitOrder.push(node);
        allVisited.push(node);

        if (node === 'goal_physical' || node === 'goal_virtual') {
          return {
            path: reconstructPath(cameFrom, node),
            visited: allVisited,
            cost: calculatePathCost(reconstructPath(cameFrom, node)),
            nodesExpanded: allVisited.length,
            iterationsUsed: depth + 1,
            goalReached: node
          };
        }

        for (const neighbor of getNeighbors(node)) {
          if (!visited.has(neighbor.id)) {
            cameFrom[neighbor.id] = node;
            const result = recursiveDLS(neighbor.id, currentDepth + 1, new Set(visited), {...cameFrom});
            if (result) return result;
          }
        }
        return null;
      };

      const result = recursiveDLS('start', 0, new Set(), {});
      if (result) return result;
    }
    return null;
  };

  const bidirectional = () => {
    const goals = ['goal_physical', 'goal_virtual'];
    let bestResult = null;
    let shortestCost = Infinity;

    for (const goalNode of goals) {
      const forwardQueue = ['start'];
      const backwardQueue = [goalNode];
      const forwardVisited = new Set(['start']);
      const backwardVisited = new Set([goalNode]);
      const forwardCameFrom = {};
      const backwardCameFrom = {};
      const visitOrder = ['start', goalNode];

      const getBackwardNeighbors = (nodeId) => {
        return edges.filter(e => e.to === nodeId).map(e => ({ id: e.from, cost: e.cost }));
      };

      while (forwardQueue.length > 0 && backwardQueue.length > 0) {
        if (forwardQueue.length > 0) {
          const current = forwardQueue.shift();
          
          if (backwardVisited.has(current)) {
            const forwardPath = reconstructPath(forwardCameFrom, current);
            const backwardPath = [];
            let node = current;
            while (backwardCameFrom[node]) {
              node = backwardCameFrom[node];
              backwardPath.push(node);
            }
            
            const fullPath = [...forwardPath, ...backwardPath];
            const cost = calculatePathCost(fullPath);
            
            if (cost < shortestCost) {
              shortestCost = cost;
              bestResult = {
                path: fullPath,
                visited: visitOrder,
                cost: cost,
                nodesExpanded: visitOrder.length,
                meetingPoint: current,
                goalReached: goalNode
              };
            }
            break;
          }

          for (const neighbor of getNeighbors(current)) {
            if (!forwardVisited.has(neighbor.id)) {
              forwardVisited.add(neighbor.id);
              visitOrder.push(neighbor.id);
              forwardCameFrom[neighbor.id] = current;
              forwardQueue.push(neighbor.id);
            }
          }
        }

        if (backwardQueue.length > 0) {
          const current = backwardQueue.shift();
          
          if (forwardVisited.has(current)) {
            const forwardPath = reconstructPath(forwardCameFrom, current);
            const backwardPath = [];
            let node = current;
            while (backwardCameFrom[node]) {
              node = backwardCameFrom[node];
              backwardPath.push(node);
            }
            
            const fullPath = [...forwardPath, ...backwardPath];
            const cost = calculatePathCost(fullPath);
            
            if (cost < shortestCost) {
              shortestCost = cost;
              bestResult = {
                path: fullPath,
                visited: visitOrder,
                cost: cost,
                nodesExpanded: visitOrder.length,
                meetingPoint: current,
                goalReached: goalNode
              };
            }
            break;
          }

          for (const neighbor of getBackwardNeighbors(current)) {
            if (!backwardVisited.has(neighbor.id)) {
              backwardVisited.add(neighbor.id);
              visitOrder.push(neighbor.id);
              backwardCameFrom[neighbor.id] = current;
              backwardQueue.push(neighbor.id);
            }
          }
        }
      }
    }
    return bestResult;
  };

  const greedy = () => {
    const getHeuristic = (nodeId) => {
      const node = nodes.find(n => n.id === nodeId);
      return node?.heuristic || 0;
    };

    const pq = [{ id: 'start', h: getHeuristic('start') }];
    const visited = new Set();
    const cameFrom = {};
    const visitOrder = [];

    while (pq.length > 0) {
      pq.sort((a, b) => a.h - b.h);
      const current = pq.shift();
      const currentId = current.id;

      if (visited.has(currentId)) continue;
      
      visited.add(currentId);
      visitOrder.push(currentId);

      if (currentId === 'goal_physical' || currentId === 'goal_virtual') {
        return {
          path: reconstructPath(cameFrom, currentId),
          visited: visitOrder,
          cost: calculatePathCost(reconstructPath(cameFrom, currentId)),
          nodesExpanded: visitOrder.length,
          goalReached: currentId
        };
      }

      for (const neighbor of getNeighbors(currentId)) {
        if (!visited.has(neighbor.id)) {
          cameFrom[neighbor.id] = currentId;
          pq.push({ id: neighbor.id, h: getHeuristic(neighbor.id) });
        }
      }
    }
    return null;
  };

  const astar = () => {
    const getHeuristic = (nodeId) => {
      const node = nodes.find(n => n.id === nodeId);
      return node?.heuristic || 0;
    };

    const pq = [{ id: 'start', f: 0, g: 0 }];
    const visited = new Set();
    const cameFrom = {};
    const gScore = { start: 0 };
    const visitOrder = [];

    while (pq.length > 0) {
      pq.sort((a, b) => a.f - b.f);
      const current = pq.shift();
      const currentId = current.id;
      const currentG = current.g;

      if (visited.has(currentId)) continue;
      
      visited.add(currentId);
      visitOrder.push(currentId);

      if (currentId === 'goal_physical' || currentId === 'goal_virtual') {
        return {
          path: reconstructPath(cameFrom, currentId),
          visited: visitOrder,
          cost: currentG,
          nodesExpanded: visitOrder.length,
          goalReached: currentId
        };
      }

      for (const neighbor of getNeighbors(currentId)) {
        const tentativeG = currentG + neighbor.cost;
        if (!gScore[neighbor.id] || tentativeG < gScore[neighbor.id]) {
          gScore[neighbor.id] = tentativeG;
          const h = getHeuristic(neighbor.id);
          const f = tentativeG + h;
          cameFrom[neighbor.id] = currentId;
          pq.push({ id: neighbor.id, f, g: tentativeG });
        }
      }
    }
    return null;
  };

  const calculatePathCost = (path) => {
    let cost = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const edge = edges.find(e => e.from === path[i] && e.to === path[i + 1]);
      if (edge) cost += edge.cost;
    }
    return cost;
  };

  const runSearch = () => {
    setIsSearching(true);
    setVisitedNodes([]);
    setPathNodes([]);

    // Start timing
    const startTime = performance.now();
    
    let result;
    switch (algorithm) {
      case 'bfs': result = bfs(); break;
      case 'dfs': result = dfs(); break;
      case 'dls': result = dls(); break;
      case 'ids': result = ids(); break;
      case 'bidirectional': result = bidirectional(); break;
      case 'ucs': result = ucs(); break;
      case 'greedy': result = greedy(); break;
      case 'astar': result = astar(); break;
      default: result = bfs();
    }

    // End timing
    const endTime = performance.now();
    const executionTime = (endTime - startTime).toFixed(3);

    if (result) {
      result.executionTime = executionTime;
      result.algorithmName = algorithmInfo[algorithm].name;
      
      // Add to results history
      setAllResults(prev => {
        const updated = [...prev];
        const existingIndex = updated.findIndex(r => r.algorithmName === result.algorithmName);
        if (existingIndex >= 0) {
          updated[existingIndex] = result;
        } else {
          updated.push(result);
        }
        return updated;
      });
    }

    setSearchResult(result);
    
    if (result) {
      animateSearch(result);
    }
  };

  const animateSearch = (result) => {
    let step = 0;
    const interval = setInterval(() => {
      if (step < result.visited.length) {
        setVisitedNodes(result.visited.slice(0, step + 1));
        step++;
      } else {
        setPathNodes(result.path);
        clearInterval(interval);
        setIsSearching(false);
      }
    }, 300);
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    edges.forEach(edge => {
      const fromNode = nodes.find(n => n.id === edge.from);
      const toNode = nodes.find(n => n.id === edge.to);
      if (!fromNode || !toNode) return;

      const isInPath = pathNodes.length > 1 && 
        pathNodes.includes(edge.from) && 
        pathNodes.includes(edge.to) &&
        Math.abs(pathNodes.indexOf(edge.from) - pathNodes.indexOf(edge.to)) === 1;

      ctx.beginPath();
      ctx.moveTo(fromNode.x, fromNode.y);
      ctx.lineTo(toNode.x, toNode.y);
      ctx.strokeStyle = isInPath ? '#10b981' : '#475569';
      ctx.lineWidth = isInPath ? 5 : 3;
      ctx.stroke();

      const angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
      const headlen = 15;
      ctx.beginPath();
      ctx.moveTo(toNode.x - 50 * Math.cos(angle), toNode.y - 50 * Math.sin(angle));
      ctx.lineTo(
        toNode.x - 50 * Math.cos(angle) - headlen * Math.cos(angle - Math.PI / 6),
        toNode.y - 50 * Math.sin(angle) - headlen * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        toNode.x - 50 * Math.cos(angle) - headlen * Math.cos(angle + Math.PI / 6),
        toNode.y - 50 * Math.sin(angle) - headlen * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fillStyle = isInPath ? '#10b981' : '#475569';
      ctx.fill();

      const midX = (fromNode.x + toNode.x) / 2;
      const midY = (fromNode.y + toNode.y) / 2;
      
      const dx = toNode.x - fromNode.x;
      const dy = toNode.y - fromNode.y;
      const length = Math.sqrt(dx * dx + dy * dy);
      const offsetDistance = 12;
      const offsetX = (-dy / length) * offsetDistance;
      const offsetY = (dx / length) * offsetDistance;
      
      const costX = midX + offsetX;
      const costY = midY + offsetY;
      
      const costText = edge.cost.toString();
      ctx.font = 'bold 18px sans-serif';
      const textMetrics = ctx.measureText(costText);
      const textWidth = textMetrics.width;
      const textHeight = 18;
      const padding = 5;
      
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(
        costX - textWidth / 2 - padding,
        costY - textHeight / 2 - padding,
        textWidth + padding * 2,
        textHeight + padding * 2
      );
      
      ctx.fillStyle = isInPath ? '#059669' : '#dc2626';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(costText, costX, costY);
    });

    nodes.forEach(node => {
      const isVisited = visitedNodes.includes(node.id);
      const isInPath = pathNodes.includes(node.id);
      const isStart = node.type === 'start';
      const isGoal = node.type === 'goal';

      ctx.beginPath();
      ctx.arc(node.x, node.y, 50, 0, 2 * Math.PI);
      
      if (isInPath) {
        ctx.fillStyle = '#10b981';
      } else if (isVisited) {
        ctx.fillStyle = '#fbbf24';
      } else if (isStart) {
        ctx.fillStyle = '#3b82f6';
      } else if (isGoal) {
        ctx.fillStyle = '#ef4444';
      } else {
        ctx.fillStyle = '#fff';
      }
      
      ctx.fill();
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = isInPath || isVisited ? '#fff' : '#1e293b';
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lines = node.label.split(' ');
      const numLines = lines.length;
      const startY = node.y - ((numLines - 1) * 7) - 10;
      lines.forEach((line, i) => {
        ctx.fillText(line, node.x, startY + i * 14);
      });

      if (node.heuristic !== undefined) {
        if (isInPath || isVisited) {
          ctx.fillStyle = '#fff';
        } else if (isStart || isGoal) {
          ctx.fillStyle = '#fff';
        } else {
          ctx.fillStyle = '#7c3aed';
        }
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`h:${node.heuristic}`, node.x, node.y + 23);
      }
    });
  };

  useEffect(() => {
    drawCanvas();
  }, [nodes, edges, visitedNodes, pathNodes]);

  const algorithmInfo = {
    bfs: {
      name: 'Breadth-First Search',
      type: 'Uninformed',
      description: 'Explores all neighbors before moving to next level. Guarantees shortest path in unweighted graphs.'
    },
    dfs: {
      name: 'Depth-First Search',
      type: 'Uninformed',
      description: 'Explores as far as possible along each branch. Does not guarantee optimal path.'
    },
    dls: {
      name: 'Depth-Limited Search',
      type: 'Uninformed',
      description: 'DFS with a depth limit. Prevents infinite loops but may not find solution if limit is too small. Took LIMIT=6.',
    },
    ids: {
      name: 'Iterative Deepening Search',
      type: 'Uninformed',
      description: 'Repeatedly applies DLS with increasing depth limits. Combines benefits of BFS and DFS.',
    },
    bidirectional: {
      name: 'Bidirectional Search',
      type: 'Uninformed',
      description: 'Searches from both start and goal simultaneously. Meets in the middle for faster results.',
    },
    ucs: {
      name: 'Uniform Cost Search',
      type: 'Uninformed',
      description: 'Expands nodes with lowest path cost first. Guarantees optimal path with weighted edges.',
    },
    greedy: {
      name: 'Greedy Best-First',
      type: 'Informed',
      description: 'Uses heuristic to select most promising node. Fast but does not guarantee optimal path.',
    },
    astar: {
      name: 'A* Search',
      type: 'Informed',
      description: 'Combines path cost and heuristic. Guarantees optimal path with admissible heuristic.',
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-6 border border-purple-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                University Tech Conference Planning
              </h1>
              <p className="text-gray-600 text-lg">
                Search Algorithms Demo - Find the optimal task sequence
              </p>
            </div>
          </div>

          {showInfo && (
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-indigo-500 rounded-r-lg p-5 mb-6 shadow-md">
              <div className="flex items-start">
                <Info className="w-6 h-6 text-indigo-600 mr-3 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-800 leading-relaxed">
                  <p className="font-bold text-indigo-900 mb-2 text-base">Problem Context:</p>
                  <p>This system models planning a <strong className="text-indigo-700">University Tech Conference</strong>. Each node represents 
                  a specific tasks need to perform and edges represent dependencies with time costs in days. A critical early step is <strong className="text-indigo-700">Define Topics/Tracks</strong> where 
                  the committee decides conference themes (AI, Web Dev, Cloud Computing, etc.) <strong className="text-indigo-700">before</strong> requesting 
                  budget or inviting speakers. This content planning happens immediately after proposal approval and drives 
                  all subsequent decisions. Students organize the conference themselves - booking university halls, arranging 
                  external catering services, renting AV equipment, inviting industry speakers, and managing all logistics. 
                  The system has <strong className="text-indigo-700">TWO goal nodes</strong>: Physical Conference (in-person) or Virtual Conference (online), 
                  allowing algorithms to find optimal paths to either outcome.</p>
                </div>
              </div>
            </div>
          )}

          {/* Graph Section - Full Width */}
          <div className="mb-6">
            <div className="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-6 border-2 border-purple-200 shadow-lg">
              <canvas
                ref={canvasRef}
                width={1400}
                height={1150}
                className="border-2 border-gray-300 rounded-lg bg-white mx-auto shadow-inner"
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </div>
          </div>

          {/* Controls and Info Section - Below Graph */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 shadow-lg border border-indigo-200">
              <h3 className="font-bold text-indigo-900 mb-4 flex items-center text-lg">
                <Settings className="w-6 h-6 mr-2" />
                Search Algorithm
              </h3>
              
              <select
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
                className="w-full p-3 border-2 border-indigo-200 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                disabled={isSearching}
              >
                <optgroup label="Uninformed Search">
                  <option value="bfs">Breadth-First Search (BFS)</option>
                  <option value="dfs">Depth-First Search (DFS)</option>
                  <option value="dls">Depth-Limited Search (DLS)</option>
                  <option value="ids">Iterative Deepening Search (IDS)</option>
                  <option value="bidirectional">Bidirectional Search</option>
                  <option value="ucs">Uniform Cost Search (UCS)</option>
                </optgroup>
                <optgroup label="Informed Search">
                  <option value="greedy">Greedy Best-First</option>
                  <option value="astar">A* Search</option>
                </optgroup>
              </select>

              <button
                onClick={runSearch}
                disabled={isSearching}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 flex items-center justify-center font-semibold shadow-md transition-all transform hover:scale-105"
              >
                <Play className="w-5 h-5 mr-2" />
                {isSearching ? 'Running...' : 'Run Search'}
              </button>
            </div>

            <div className="bg-white rounded-xl p-5 border-2 border-purple-200 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Algorithm Info</h3>
              <div className="text-sm space-y-2">
                <p><span className="font-semibold text-indigo-700">Name:</span> <span className="text-gray-800">{algorithmInfo[algorithm].name}</span></p>
                <p><span className="font-semibold text-indigo-700">Type:</span> <span className="text-gray-800">{algorithmInfo[algorithm].type}</span></p>
                <p className="text-gray-700 leading-relaxed">{algorithmInfo[algorithm].description}</p>
                <p className="text-xs text-gray-500 bg-gray-50 p-2 rounded">{algorithmInfo[algorithm].complexity}</p>
              </div>
            </div>

            {searchResult && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-300 shadow-lg">
                <h3 className="font-bold text-green-900 mb-3 text-lg flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Search Results
                </h3>
                <div className="text-sm space-y-2">
                  <p className="bg-yellow-100 border border-yellow-300 rounded px-2 py-1">
                    <span className="font-semibold text-yellow-900">⚡ Execution Time:</span> 
                    <span className="text-yellow-900 font-bold ml-1">{searchResult.executionTime} ms</span>
                  </p>
                  <p><span className="font-semibold text-green-700">Path Cost:</span> <span className="text-gray-800">{searchResult.cost} days</span></p>
                  <p><span className="font-semibold text-green-700">Nodes Expanded:</span> <span className="text-gray-800">{searchResult.nodesExpanded}</span></p>
                  <p><span className="font-semibold text-green-700">Path Length:</span> <span className="text-gray-800">{searchResult.path.length} tasks</span></p>
                  {searchResult.depthLimit && (
                    <p><span className="font-semibold text-green-700">Depth Limit:</span> <span className="text-gray-800">{searchResult.depthLimit}</span></p>
                  )}
                  {searchResult.iterationsUsed && (
                    <p><span className="font-semibold text-green-700">Iterations:</span> <span className="text-gray-800">{searchResult.iterationsUsed}</span></p>
                  )}
                  {searchResult.meetingPoint && (
                    <p><span className="font-semibold text-green-700">Meeting Point:</span> <span className="text-gray-800">{nodes.find(n => n.id === searchResult.meetingPoint)?.label}</span></p>
                  )}
                  {searchResult.goalReached && (
                    <p><span className="font-semibold text-green-700">Goal Reached:</span> <span className="text-gray-800">{nodes.find(n => n.id === searchResult.goalReached)?.label}</span></p>
                  )}
                  <div className="mt-3 pt-3 border-t border-green-300">
                    <p className="font-semibold text-green-900 mb-2">Task Sequence:</p>
                    <div className="text-xs space-y-1 max-h-32 overflow-y-auto bg-white p-2 rounded">
                      {searchResult.path.map((nodeId, idx) => {
                        const node = nodes.find(n => n.id === nodeId);
                        return (
                          <div key={idx} className="flex items-center py-1">
                            <span className="text-green-700 font-bold mr-2">{idx + 1}.</span>
                            <span className="text-gray-800">{node?.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-gradient-to-br from-gray-50 to-slate-100 rounded-xl p-5 border-2 border-gray-300 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">Legend</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center">
                  <div className="w-7 h-7 rounded-full bg-blue-500 mr-3 shadow-md"></div>
                  <span className="text-gray-800 font-medium">Start Node</span>
                </div>
                <div className="flex items-center">
                  <div className="w-7 h-7 rounded-full bg-red-500 mr-3 shadow-md"></div>
                  <span className="text-gray-800 font-medium">Goal Nodes (2)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-7 h-7 rounded-full bg-yellow-400 mr-3 shadow-md"></div>
                  <span className="text-gray-800 font-medium">Visited Node</span>
                </div>
                <div className="flex items-center">
                  <div className="w-7 h-7 rounded-full bg-green-500 mr-3 shadow-md"></div>
                  <span className="text-gray-800 font-medium">Path Node</span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Comparison Table */}
          {allResults.length > 0 && (
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-300 shadow-lg">
              <h3 className="font-bold text-purple-900 mb-4 text-xl flex items-center">
                <TrendingUp className="w-6 h-6 mr-2" />
                Algorithm Performance Comparison
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-purple-200 border-b-2 border-purple-400">
                      <th className="p-3 text-left font-bold text-purple-900">Algorithm</th>
                      <th className="p-3 text-center font-bold text-purple-900">Time (ms)</th>
                      <th className="p-3 text-center font-bold text-purple-900">Nodes</th>
                      <th className="p-3 text-center font-bold text-purple-900">Path Length</th>
                      <th className="p-3 text-center font-bold text-purple-900">Cost (days)</th>
                      <th className="p-3 text-center font-bold text-purple-900">Goal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allResults.map((result, idx) => {
                      const goalLabel = nodes.find(n => n.id === result.goalReached)?.label || 'N/A';
                      const isOptimal = result.cost <= Math.min(...allResults.map(r => r.cost));
                      const isFastest = parseFloat(result.executionTime) <= Math.min(...allResults.map(r => parseFloat(r.executionTime)));
                      
                      return (
                        <tr key={idx} className={`border-b border-purple-200 hover:bg-purple-100 transition-colors ${idx % 2 === 0 ? 'bg-white' : 'bg-purple-50'}`}>
                          <td className="p-3 font-semibold text-gray-800">{result.algorithmName}</td>
                          <td className={`p-3 text-center ${isFastest ? 'bg-green-200 font-bold text-green-900' : 'text-gray-700'}`}>
                            {result.executionTime} {isFastest && '⚡'}
                          </td>
                          <td className="p-3 text-center text-gray-700">{result.nodesExpanded}</td>
                          <td className="p-3 text-center text-gray-700">{result.path.length}</td>
                          <td className={`p-3 text-center ${isOptimal ? 'bg-blue-200 font-bold text-blue-900' : 'text-gray-700'}`}>
                            {result.cost} {isOptimal && '✓'}
                          </td>
                          <td className="p-3 text-center">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              goalLabel.includes('Virtual') ? 'bg-green-200 text-green-800' : 'bg-orange-200 text-orange-800'
                            }`}>
                              {goalLabel.replace(' Conference', '')}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 flex gap-4 text-xs text-gray-600">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-green-700">⚡</span> = Fastest Execution
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-blue-700">✓</span> = Optimal Cost
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventPlanningSearch;