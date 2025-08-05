import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, Target, DollarSign, Activity, Zap, Brain, Award } from 'lucide-react';
import { AnimatedCounter } from '@/components/AnimatedCounter';

export const PerformanceMetrics = () => {
  const [performanceData, setPerformanceData] = useState([
    { date: '2024-01', returns: 8.5, sharpe: 1.2, drawdown: -2.1 },
    { date: '2024-02', returns: 12.3, sharpe: 1.5, drawdown: -1.8 },
    { date: '2024-03', returns: 15.7, sharpe: 1.8, drawdown: -3.2 },
    { date: '2024-04', returns: 18.9, sharpe: 2.1, drawdown: -2.5 },
    { date: '2024-05', returns: 22.4, sharpe: 2.3, drawdown: -1.9 },
    { date: '2024-06', returns: 25.8, sharpe: 2.5, drawdown: -2.8 }
  ]);

  const [dailyPerformance] = useState([
    { time: '09:30', pnl: 1250, volume: 45000 },
    { time: '10:00', pnl: 2100, volume: 52000 },
    { time: '10:30', pnl: 1875, volume: 48000 },
    { time: '11:00', pnl: 3200, volume: 61000 },
    { time: '11:30', pnl: 2950, volume: 58000 },
    { time: '12:00', pnl: 4100, volume: 67000 },
    { time: '12:30', pnl: 3850, volume: 64000 },
    { time: '13:00', pnl: 5200, volume: 72000 },
    { time: '13:30', pnl: 4950, volume: 69000 },
    { time: '14:00', pnl: 6100, volume: 78000 },
    { time: '14:30', pnl: 5800, volume: 75000 },
    { time: '15:00', pnl: 7250, volume: 82000 }
  ]);

  const [strategyComparison] = useState([
    { name: 'Quantum-RL Hybrid', returns: 25.8, sharpe: 2.5, maxDD: -2.8, winRate: 68.5 },
    { name: 'Classical ML', returns: 18.2, sharpe: 1.8, maxDD: -5.2, winRate: 62.1 },
    { name: 'Traditional HFT', returns: 12.4, sharpe: 1.2, maxDD: -8.7, winRate: 55.3 },
    { name: 'Buy & Hold', returns: 7.8, sharpe: 0.9, maxDD: -15.2, winRate: 45.2 }
  ]);

  const [riskMetrics] = useState([
    { name: 'Low Risk', value: 35, color: '#10B981' },
    { name: 'Medium Risk', value: 45, color: '#F59E0B' },
    { name: 'High Risk', value: 20, color: '#EF4444' }
  ]);

  const keyMetrics = {
    totalReturns: 247.8,
    sharpeRatio: 2.85,
    maxDrawdown: -2.8,
    winRate: 68.5,
    avgWin: 1250,
    avgLoss: -650,
    totalTrades: 2847,
    profitFactor: 2.34
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Award className="w-8 h-8 text-quantum-primary" />
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-quantum-primary to-quantum-secondary bg-clip-text text-transparent">
            Performance Analytics
          </h1>
          <p className="text-muted-foreground">Comprehensive trading performance analysis and metrics</p>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-6 h-6 text-quantum-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-quantum-primary">
              <AnimatedCounter target={keyMetrics.totalReturns} suffix="%" />
            </div>
            <p className="text-xs text-muted-foreground">Total Returns</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <Target className="w-6 h-6 text-quantum-secondary mx-auto mb-2" />
            <div className="text-2xl font-bold text-quantum-secondary">
              <AnimatedCounter target={keyMetrics.sharpeRatio} />
            </div>
            <p className="text-xs text-muted-foreground">Sharpe Ratio</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <Activity className="w-6 h-6 text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-red-500">
              <AnimatedCounter target={keyMetrics.maxDrawdown} suffix="%" />
            </div>
            <p className="text-xs text-muted-foreground">Max Drawdown</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <Zap className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-500">
              <AnimatedCounter target={keyMetrics.winRate} suffix="%" />
            </div>
            <p className="text-xs text-muted-foreground">Win Rate</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <DollarSign className="w-6 h-6 text-quantum-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-quantum-accent">
              $<AnimatedCounter target={keyMetrics.avgWin} />
            </div>
            <p className="text-xs text-muted-foreground">Avg Win</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <DollarSign className="w-6 h-6 text-orange-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-500">
              $<AnimatedCounter target={Math.abs(keyMetrics.avgLoss)} />
            </div>
            <p className="text-xs text-muted-foreground">Avg Loss</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <Brain className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-500">
              <AnimatedCounter target={keyMetrics.totalTrades} />
            </div>
            <p className="text-xs text-muted-foreground">Total Trades</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4 text-center">
            <Award className="w-6 h-6 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-500">
              <AnimatedCounter target={keyMetrics.profitFactor} />
            </div>
            <p className="text-xs text-muted-foreground">Profit Factor</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="performance" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="daily">Daily P&L</TabsTrigger>
          <TabsTrigger value="comparison">Strategy Comparison</TabsTrigger>
          <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-quantum-primary" />
                Cumulative Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="returnsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--quantum-primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--quantum-primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="returns"
                      stroke="hsl(var(--quantum-primary))"
                      fill="url(#returnsGradient)"
                      strokeWidth={3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="daily" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-quantum-secondary" />
                Daily P&L and Volume
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyPerformance}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar yAxisId="left" dataKey="pnl" fill="hsl(var(--quantum-primary))" radius={4} />
                    <Line yAxisId="right" type="monotone" dataKey="volume" stroke="hsl(var(--quantum-secondary))" strokeWidth={2} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-quantum-accent" />
                Strategy Performance Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {strategyComparison.map((strategy, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold">{strategy.name}</h3>
                      <Badge variant={index === 0 ? "default" : "secondary"}>
                        {index === 0 ? 'Best Performance' : 'Benchmark'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Returns</p>
                        <p className="text-lg font-bold text-quantum-primary">{strategy.returns}%</p>
                        <Progress value={strategy.returns} max={30} className="h-2 mt-1" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Sharpe Ratio</p>
                        <p className="text-lg font-bold text-quantum-secondary">{strategy.sharpe}</p>
                        <Progress value={strategy.sharpe * 33.33} className="h-2 mt-1" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Max Drawdown</p>
                        <p className="text-lg font-bold text-red-500">{strategy.maxDD}%</p>
                        <Progress value={100 - Math.abs(strategy.maxDD * 6.67)} className="h-2 mt-1" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Win Rate</p>
                        <p className="text-lg font-bold text-green-500">{strategy.winRate}%</p>
                        <Progress value={strategy.winRate} className="h-2 mt-1" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risk" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-quantum-primary" />
                  Risk Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskMetrics}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                      >
                        {riskMetrics.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Risk Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Value at Risk (95%)</span>
                    <span className="text-xl font-bold text-red-600">$2,500</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Expected Shortfall</span>
                    <span className="text-xl font-bold text-red-600">$3,200</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Beta</span>
                    <span className="text-xl font-bold text-blue-600">0.85</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Correlation</span>
                    <span className="text-xl font-bold text-purple-600">0.23</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};