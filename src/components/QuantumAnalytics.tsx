import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Brain, Cpu, Zap, Target, TrendingUp, Activity } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export const QuantumAnalytics = () => {
  const quantumMetrics = [
    { name: 'Qubit Utilization', value: 85, color: '#8B5CF6' },
    { name: 'Gate Fidelity', value: 99.7, color: '#06B6D4' },
    { name: 'Coherence Time', value: 92, color: '#10B981' },
    { name: 'Error Rate', value: 0.3, color: '#F59E0B', inverse: true }
  ];

  const algorithmPerformance = [
    { algorithm: 'QSVM', accuracy: 94.5, speed: 0.08, stability: 96.2 },
    { algorithm: 'VQC', accuracy: 92.1, speed: 0.12, stability: 94.8 },
    { algorithm: 'QAOA', accuracy: 89.7, speed: 0.15, stability: 91.3 },
    { algorithm: 'QNN', accuracy: 96.3, speed: 0.06, stability: 98.1 }
  ];

  const predictionAccuracy = [
    { time: '09:00', quantum: 96, classical: 87 },
    { time: '10:00', quantum: 94, classical: 85 },
    { time: '11:00', quantum: 97, classical: 89 },
    { time: '12:00', quantum: 95, classical: 86 },
    { time: '13:00', quantum: 98, classical: 91 },
    { time: '14:00', quantum: 96, classical: 88 },
    { time: '15:00', quantum: 99, classical: 92 }
  ];

  const portfolioDistribution = [
    { name: 'Tech Stocks', value: 35, color: '#8B5CF6' },
    { name: 'Healthcare', value: 20, color: '#06B6D4' },
    { name: 'Energy', value: 15, color: '#10B981' },
    { name: 'Finance', value: 18, color: '#F59E0B' },
    { name: 'Consumer', value: 12, color: '#EF4444' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Brain className="w-8 h-8 text-quantum-primary" />
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-quantum-primary to-quantum-secondary bg-clip-text text-transparent">
            Quantum Analytics
          </h1>
          <p className="text-muted-foreground">Advanced quantum computing metrics and performance analysis</p>
        </div>
      </div>

      {/* Quantum System Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quantumMetrics.map((metric, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-sm text-muted-foreground">{metric.name}</h3>
                {index === 0 && <Cpu className="w-5 h-5 text-quantum-primary" />}
                {index === 1 && <Target className="w-5 h-5 text-quantum-secondary" />}
                {index === 2 && <Zap className="w-5 h-5 text-quantum-accent" />}
                {index === 3 && <Activity className="w-5 h-5 text-orange-500" />}
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold" style={{ color: metric.color }}>
                  {metric.value}{metric.inverse ? '%' : metric.name.includes('Time') ? 'μs' : '%'}
                </div>
                <Progress 
                  value={metric.inverse ? 100 - metric.value : metric.value} 
                  className="h-2"
                />
                <Badge 
                  variant={metric.value > 90 || (metric.inverse && metric.value < 1) ? "default" : "secondary"}
                  className="text-xs"
                >
                  {metric.value > 90 || (metric.inverse && metric.value < 1) ? 'Optimal' : 'Good'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Algorithm Performance Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-quantum-primary" />
              Algorithm Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={algorithmPerformance}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="algorithm" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="accuracy" fill="hsl(var(--quantum-primary))" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-quantum-secondary" />
              Prediction Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={predictionAccuracy}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                  <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="quantum" 
                    stroke="hsl(var(--quantum-primary))" 
                    strokeWidth={3}
                    name="Quantum Model"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="classical" 
                    stroke="hsl(var(--quantum-secondary))" 
                    strokeWidth={3}
                    strokeDasharray="5 5"
                    name="Classical Model"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Portfolio Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quantum Circuit Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {algorithmPerformance.map((algo, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{algo.algorithm}</span>
                    <div className="flex gap-4 text-sm">
                      <span>Accuracy: {algo.accuracy}%</span>
                      <span>Speed: {algo.speed}ms</span>
                      <span>Stability: {algo.stability}%</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Progress value={algo.accuracy} className="h-2" />
                      <span className="text-xs text-muted-foreground">Accuracy</span>
                    </div>
                    <div>
                      <Progress value={100 - (algo.speed * 100)} className="h-2" />
                      <span className="text-xs text-muted-foreground">Speed</span>
                    </div>
                    <div>
                      <Progress value={algo.stability} className="h-2" />
                      <span className="text-xs text-muted-foreground">Stability</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Portfolio Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px] mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={portfolioDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {portfolioDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {portfolioDistribution.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};