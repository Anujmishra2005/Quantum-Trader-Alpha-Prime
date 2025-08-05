import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, Play, Pause, BarChart3 } from 'lucide-react';

export const RealTimeChart = () => {
  const [isLive, setIsLive] = useState(true);
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [chartData, setChartData] = useState<any[]>([]);
  const [currentPrice, setCurrentPrice] = useState(175.23);

  const stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 175.23, change: 2.34 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2834.56, change: -12.45 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.92, change: 8.76 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.78, change: 5.23 },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 521.43, change: 15.67 }
  ];

  // Initialize chart data
  useEffect(() => {
    const initialData = [];
    const now = new Date();
    for (let i = 50; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60000);
      const basePrice = 175;
      const variation = (Math.random() - 0.5) * 10;
      initialData.push({
        time: time.toLocaleTimeString(),
        price: basePrice + variation,
        volume: Math.floor(Math.random() * 1000000) + 500000
      });
    }
    setChartData(initialData);
  }, []);

  // Real-time data updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const now = new Date();
      const newPrice = currentPrice + (Math.random() - 0.5) * 2;
      
      setCurrentPrice(newPrice);
      
      setChartData(prev => {
        const newData = [...prev.slice(1), {
          time: now.toLocaleTimeString(),
          price: newPrice,
          volume: Math.floor(Math.random() * 1000000) + 500000
        }];
        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isLive, currentPrice]);

  const selectedStockData = stocks.find(s => s.symbol === selectedStock);

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <BarChart3 className="w-6 h-6 text-quantum-primary" />
            <CardTitle className="text-xl">Real-Time Market Data</CardTitle>
            <Badge variant={isLive ? "default" : "secondary"} className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
              {isLive ? 'Live' : 'Paused'}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsLive(!isLive)}
              variant={isLive ? "destructive" : "default"}
              size="sm"
            >
              {isLive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isLive ? 'Pause' : 'Resume'}
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        {/* Stock Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {stocks.map((stock) => (
            <Button
              key={stock.symbol}
              variant={selectedStock === stock.symbol ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedStock(stock.symbol)}
              className="flex flex-col items-start p-3 h-auto"
            >
              <div className="font-semibold">{stock.symbol}</div>
              <div className="text-xs opacity-75">${stock.price.toFixed(2)}</div>
              <div className={`text-xs ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
              </div>
            </Button>
          ))}
        </div>

        {/* Current Price Display */}
        {selectedStockData && (
          <div className="mb-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold">{selectedStockData.symbol}</h3>
                <p className="text-sm text-muted-foreground">{selectedStockData.name}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">${currentPrice.toFixed(2)}</div>
                <div className={`flex items-center gap-1 ${selectedStockData.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  <TrendingUp className="w-4 h-4" />
                  <span>{selectedStockData.change >= 0 ? '+' : ''}{selectedStockData.change.toFixed(2)} ({((selectedStockData.change / selectedStockData.price) * 100).toFixed(2)}%)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Chart */}
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--quantum-primary))" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(var(--quantum-primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 12 }} 
                interval="preserveStartEnd"
              />
              <YAxis 
                domain={['dataMin - 1', 'dataMax + 1']}
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => `$${value.toFixed(2)}`}
              />
              <Tooltip 
                labelFormatter={(label) => `Time: ${label}`}
                formatter={(value: any) => [`$${value.toFixed(2)}`, 'Price']}
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Area
                type="monotone"
                dataKey="price"
                stroke="hsl(var(--quantum-primary))"
                fill="url(#priceGradient)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};