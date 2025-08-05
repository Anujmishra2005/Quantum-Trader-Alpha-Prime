import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { RealTimeChart } from '@/components/RealTimeChart';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity,
  Zap,
  Brain,
  Target,
  Play,
  Pause
} from 'lucide-react';

export const TradingDashboard = () => {
  const [isTrading, setIsTrading] = useState(false);
  const [tradingData, setTradingData] = useState({
    totalProfit: 125847.32,
    todayGain: 8.47,
    activeTrades: 247,
    successRate: 94.2,
    latency: 0.08,
    orders: 1834
  });

  const [recentTrades] = useState([
    { symbol: 'AAPL', action: 'BUY', price: 175.23, quantity: 100, profit: 2847.32, status: 'completed' },
    { symbol: 'GOOGL', action: 'SELL', price: 2834.56, quantity: 50, profit: 1205.84, status: 'completed' },
    { symbol: 'TSLA', action: 'BUY', price: 248.92, quantity: 75, profit: -324.12, status: 'completed' },
    { symbol: 'MSFT', action: 'SELL', price: 412.78, quantity: 120, profit: 3456.89, status: 'pending' },
    { symbol: 'NVDA', action: 'BUY', price: 521.43, quantity: 80, profit: 1842.55, status: 'completed' }
  ]);

  useEffect(() => {
    if (isTrading) {
      const interval = setInterval(() => {
        setTradingData(prev => ({
          ...prev,
          totalProfit: prev.totalProfit + (Math.random() - 0.5) * 1000,
          todayGain: prev.todayGain + (Math.random() - 0.5) * 0.5,
          activeTrades: Math.max(0, prev.activeTrades + Math.floor((Math.random() - 0.5) * 10)),
          latency: 0.05 + Math.random() * 0.1
        }));
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isTrading]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-quantum-primary to-quantum-secondary bg-clip-text text-transparent">
            Trading Dashboard
          </h1>
          <p className="text-muted-foreground">Real-time quantum-powered trading analytics</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant={isTrading ? "default" : "secondary"} className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isTrading ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
            {isTrading ? 'Trading Active' : 'Trading Paused'}
          </Badge>
          
          <Button
            onClick={() => setIsTrading(!isTrading)}
            variant={isTrading ? "destructive" : "default"}
            className="flex items-center gap-2"
          >
            {isTrading ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isTrading ? 'Pause Trading' : 'Start Trading'}
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="hover:shadow-lg transition-all duration-300 hover-scale">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Profit</p>
                <p className="text-2xl font-bold text-green-600">
                  $<AnimatedCounter target={Math.floor(tradingData.totalProfit)} />
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 hover-scale">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Today's Gain</p>
                <p className={`text-2xl font-bold ${tradingData.todayGain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  <AnimatedCounter target={tradingData.todayGain} suffix="%" />
                </p>
              </div>
              {tradingData.todayGain >= 0 ? 
                <TrendingUp className="w-8 h-8 text-green-600" /> : 
                <TrendingDown className="w-8 h-8 text-red-600" />
              }
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 hover-scale">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Trades</p>
                <p className="text-2xl font-bold text-quantum-primary">
                  <AnimatedCounter target={tradingData.activeTrades} />
                </p>
              </div>
              <Activity className="w-8 h-8 text-quantum-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 hover-scale">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Success Rate</p>
                <p className="text-2xl font-bold text-quantum-secondary">
                  <AnimatedCounter target={tradingData.successRate} suffix="%" />
                </p>
              </div>
              <Target className="w-8 h-8 text-quantum-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 hover-scale">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Latency</p>
                <p className="text-2xl font-bold text-quantum-accent">
                  <AnimatedCounter target={tradingData.latency} suffix="ms" />
                </p>
              </div>
              <Zap className="w-8 h-8 text-quantum-accent" />
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300 hover-scale">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold text-foreground">
                  <AnimatedCounter target={tradingData.orders} />
                </p>
              </div>
              <Brain className="w-8 h-8 text-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Trades */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-quantum-primary" />
            Recent Trades
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTrades.map((trade, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                <div className="flex items-center gap-4">
                  <Badge variant={trade.action === 'BUY' ? 'default' : 'destructive'}>
                    {trade.action}
                  </Badge>
                  <div>
                    <p className="font-semibold">{trade.symbol}</p>
                    <p className="text-sm text-muted-foreground">{trade.quantity} shares @ ${trade.price}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${trade.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${trade.profit.toLocaleString()}
                  </p>
                  <Badge variant={trade.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                    {trade.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};