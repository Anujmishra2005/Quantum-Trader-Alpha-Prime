import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react';
import { AnimatedCounter } from '@/components/AnimatedCounter';

export const LiveMarketData = () => {
  const [marketData, setMarketData] = useState([
    { symbol: 'AAPL', price: 175.23, change: 2.34, volume: 45632871, marketCap: '2.8T' },
    { symbol: 'GOOGL', price: 2834.56, change: -12.45, volume: 28451923, marketCap: '1.7T' },
    { symbol: 'TSLA', price: 248.92, change: 8.76, volume: 67234189, marketCap: '790B' },
    { symbol: 'MSFT', price: 412.78, change: 5.23, volume: 34567821, marketCap: '3.1T' },
    { symbol: 'NVDA', price: 521.43, change: 15.67, volume: 89123456, marketCap: '1.3T' },
    { symbol: 'AMZN', price: 3234.12, change: -7.89, volume: 23456789, marketCap: '1.6T' },
    { symbol: 'META', price: 487.65, change: 12.34, volume: 45678912, marketCap: '1.2T' },
    { symbol: 'NFLX', price: 567.89, change: -3.21, volume: 12345678, marketCap: '250B' }
  ]);

  const [indices] = useState([
    { name: 'S&P 500', value: 4567.89, change: 1.23 },
    { name: 'NASDAQ', value: 14234.56, change: 2.34 },
    { name: 'DOW', value: 35678.90, change: -0.87 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prev => prev.map(stock => ({
        ...stock,
        price: stock.price + (Math.random() - 0.5) * 5,
        change: stock.change + (Math.random() - 0.5) * 2,
        volume: Math.max(1000000, stock.volume + Math.floor((Math.random() - 0.5) * 1000000))
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-quantum-primary" />
          Live Market Data
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Market Indices */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Market Indices</h3>
          <div className="space-y-3">
            {indices.map((index, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-medium">{index.name}</p>
                  <p className="text-2xl font-bold">{index.value.toLocaleString()}</p>
                </div>
                <div className={`flex items-center gap-1 ${index.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {index.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="font-semibold">{index.change >= 0 ? '+' : ''}{index.change.toFixed(2)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Stocks */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Top Stocks</h3>
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {marketData.map((stock, index) => (
              <div key={stock.symbol} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">{stock.symbol}</span>
                    <Badge variant={stock.change >= 0 ? "default" : "destructive"} className="text-xs">
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Vol: {(stock.volume / 1000000).toFixed(1)}M
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-lg font-bold">
                    $<AnimatedCounter target={Math.floor(stock.price * 100) / 100} />
                  </div>
                  <div className={`text-sm font-medium ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 bg-quantum-primary/10 rounded-lg border border-quantum-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-quantum-primary" />
              <span className="text-sm font-medium">Market Cap</span>
            </div>
            <div className="text-xl font-bold">$45.7T</div>
          </div>
          
          <div className="p-4 bg-quantum-secondary/10 rounded-lg border border-quantum-secondary/20">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-quantum-secondary" />
              <span className="text-sm font-medium">Volume</span>
            </div>
            <div className="text-xl font-bold">12.4B</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};