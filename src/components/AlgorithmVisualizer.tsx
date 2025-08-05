import { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ReactFlow, 
  MiniMap, 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState, 
  addEdge,
  type Connection,
  type Edge,
  type Node
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Brain, Cpu, Database, TrendingUp, Play, Pause } from 'lucide-react';

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'input',
    data: { label: 'Market Data Input' },
    position: { x: 250, y: 25 },
    style: { background: 'hsl(var(--quantum-primary))', color: 'white', border: '2px solid hsl(var(--quantum-primary))' }
  },
  {
    id: '2',
    data: { label: 'Data Preprocessing' },
    position: { x: 100, y: 125 },
    style: { background: 'hsl(var(--muted))', border: '2px solid hsl(var(--border))' }
  },
  {
    id: '3',
    data: { label: 'Feature Engineering' },
    position: { x: 400, y: 125 },
    style: { background: 'hsl(var(--muted))', border: '2px solid hsl(var(--border))' }
  },
  {
    id: '4',
    data: { label: 'Quantum Circuit' },
    position: { x: 100, y: 225 },
    style: { background: 'hsl(var(--quantum-secondary))', color: 'white', border: '2px solid hsl(var(--quantum-secondary))' }
  },
  {
    id: '5',
    data: { label: 'Classical ML' },
    position: { x: 400, y: 225 },
    style: { background: 'hsl(var(--quantum-accent))', color: 'white', border: '2px solid hsl(var(--quantum-accent))' }
  },
  {
    id: '6',
    data: { label: 'Hybrid Processing' },
    position: { x: 250, y: 325 },
    style: { background: 'hsl(var(--quantum-primary))', color: 'white', border: '2px solid hsl(var(--quantum-primary))' }
  },
  {
    id: '7',
    data: { label: 'RL Agent' },
    position: { x: 100, y: 425 },
    style: { background: 'hsl(var(--quantum-secondary))', color: 'white', border: '2px solid hsl(var(--quantum-secondary))' }
  },
  {
    id: '8',
    data: { label: 'Risk Assessment' },
    position: { x: 400, y: 425 },
    style: { background: 'hsl(var(--quantum-accent))', color: 'white', border: '2px solid hsl(var(--quantum-accent))' }
  },
  {
    id: '9',
    type: 'output',
    data: { label: 'Trading Decision' },
    position: { x: 250, y: 525 },
    style: { background: 'hsl(var(--quantum-primary))', color: 'white', border: '2px solid hsl(var(--quantum-primary))' }
  }
];

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e1-3', source: '1', target: '3', animated: true },
  { id: 'e2-4', source: '2', target: '4', animated: true },
  { id: 'e3-5', source: '3', target: '5', animated: true },
  { id: 'e4-6', source: '4', target: '6', animated: true },
  { id: 'e5-6', source: '5', target: '6', animated: true },
  { id: 'e6-7', source: '6', target: '7', animated: true },
  { id: 'e6-8', source: '6', target: '8', animated: true },
  { id: 'e7-9', source: '7', target: '9', animated: true },
  { id: 'e8-9', source: '8', target: '9', animated: true }
];

export const AlgorithmVisualizer = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [isRunning, setIsRunning] = useState(false);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  const algorithmSteps = [
    { 
      id: '1', 
      name: 'Data Ingestion', 
      description: 'High-frequency market data collection and validation',
      status: 'completed',
      metrics: { latency: '0.08ms', throughput: '1M/s' }
    },
    { 
      id: '2', 
      name: 'Quantum Processing', 
      description: 'Quantum feature mapping and pattern recognition',
      status: 'running',
      metrics: { qubits: '16', fidelity: '99.7%' }
    },
    { 
      id: '3', 
      name: 'RL Decision Making', 
      description: 'Reinforcement learning agent action selection',
      status: 'pending',
      metrics: { actions: '247', reward: '+15.6' }
    },
    { 
      id: '4', 
      name: 'Risk Validation', 
      description: 'Real-time risk assessment and compliance checks',
      status: 'pending',
      metrics: { risk_score: '0.23', var: '$2.5K' }
    }
  ];

  const performanceMetrics = {
    accuracy: 96.8,
    latency: 0.08,
    throughput: 1247,
    profit: 247823
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Cpu className="w-8 h-8 text-quantum-primary" />
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-quantum-primary to-quantum-secondary bg-clip-text text-transparent">
            Algorithm Visualizer
          </h1>
          <p className="text-muted-foreground">Interactive quantum-classical hybrid algorithm visualization</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Algorithm Flow Diagram */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-quantum-primary" />
                Hybrid Algorithm Flow
              </CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant={isRunning ? "default" : "secondary"} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                  {isRunning ? 'Running' : 'Stopped'}
                </Badge>
                <Button
                  onClick={() => setIsRunning(!isRunning)}
                  variant={isRunning ? "destructive" : "default"}
                  size="sm"
                >
                  {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isRunning ? 'Stop' : 'Start'}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[500px] border rounded-lg">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                fitView
                attributionPosition="top-right"
              >
                <MiniMap />
                <Controls />
                <Background />
              </ReactFlow>
            </div>
          </CardContent>
        </Card>

        {/* Algorithm Steps & Metrics */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-quantum-secondary" />
                Processing Steps
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {algorithmSteps.map((step) => (
                  <div key={step.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-sm">{step.name}</h4>
                      <Badge 
                        variant={
                          step.status === 'completed' ? 'default' : 
                          step.status === 'running' ? 'destructive' : 
                          'secondary'
                        }
                        className="text-xs"
                      >
                        {step.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{step.description}</p>
                    <div className="flex gap-2 text-xs">
                      {Object.entries(step.metrics).map(([key, value]) => (
                        <span key={key} className="px-2 py-1 bg-muted rounded text-xs">
                          {key}: {value}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-quantum-accent" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Accuracy</span>
                  <span className="font-bold text-green-600">{performanceMetrics.accuracy}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Latency</span>
                  <span className="font-bold text-quantum-primary">{performanceMetrics.latency}ms</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Throughput</span>
                  <span className="font-bold text-quantum-secondary">{performanceMetrics.throughput}/s</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Profit</span>
                  <span className="font-bold text-quantum-accent">${performanceMetrics.profit.toLocaleString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Algorithm Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Algorithm Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-quantum-primary/10 rounded-lg border border-quantum-primary/20">
              <h3 className="font-semibold text-quantum-primary mb-2">Quantum Circuit</h3>
              <div className="space-y-1 text-sm">
                <div>Qubits: 16</div>
                <div>Depth: 8 layers</div>
                <div>Gates: 247</div>
                <div>Fidelity: 99.7%</div>
              </div>
            </div>

            <div className="p-4 bg-quantum-secondary/10 rounded-lg border border-quantum-secondary/20">
              <h3 className="font-semibold text-quantum-secondary mb-2">RL Agent</h3>
              <div className="space-y-1 text-sm">
                <div>Algorithm: PPO</div>
                <div>Actions: 3</div>
                <div>Learning Rate: 0.001</div>
                <div>Episodes: 10,000</div>
              </div>
            </div>

            <div className="p-4 bg-quantum-accent/10 rounded-lg border border-quantum-accent/20">
              <h3 className="font-semibold text-quantum-accent mb-2">Risk Management</h3>
              <div className="space-y-1 text-sm">
                <div>Max Risk: 2%</div>
                <div>Stop Loss: 5%</div>
                <div>Position Size: Auto</div>
                <div>VaR: $2,500</div>
              </div>
            </div>

            <div className="p-4 bg-muted/50 rounded-lg border border-border">
              <h3 className="font-semibold mb-2">Data Pipeline</h3>
              <div className="space-y-1 text-sm">
                <div>Sources: 5</div>
                <div>Frequency: 1ms</div>
                <div>Features: 127</div>
                <div>Latency: 0.08ms</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};