import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calculator, TrendingUp, Shield, Target, Zap, Brain } from 'lucide-react';

export const TradingTools = () => {
  const [riskLevel, setRiskLevel] = useState([50]);
  const [portfolioValue, setPortfolioValue] = useState('100000');
  const [stopLoss, setStopLoss] = useState('5');
  const [takeProfit, setTakeProfit] = useState('15');

  const [riskMetrics, setRiskMetrics] = useState({
    valueAtRisk: 2500,
    sharpeRatio: 1.85,
    maxDrawdown: 8.5,
    beta: 1.12
  });

  const [positionSize, setPositionSize] = useState({
    maxPosition: 15000,
    recommendedShares: 85,
    riskAmount: 750
  });

  const calculateRisk = () => {
    const portfolio = parseFloat(portfolioValue);
    const risk = riskLevel[0] / 100;
    const stopLossPercent = parseFloat(stopLoss) / 100;
    
    const maxRisk = portfolio * 0.02; // 2% max risk per trade
    const positionValue = maxRisk / stopLossPercent;
    const shares = Math.floor(positionValue / 150); // Assuming $150 per share
    
    setPositionSize({
      maxPosition: positionValue,
      recommendedShares: shares,
      riskAmount: maxRisk
    });

    setRiskMetrics({
      valueAtRisk: portfolio * 0.025,
      sharpeRatio: 1.5 + (risk * 0.7),
      maxDrawdown: 5 + (risk * 10),
      beta: 0.8 + (risk * 0.6)
    });
  };

  const strategies = [
    { name: 'Momentum Trading', description: 'High-frequency momentum-based strategy', risk: 'High', returns: '25-40%' },
    { name: 'Mean Reversion', description: 'Statistical arbitrage strategy', risk: 'Medium', returns: '15-25%' },
    { name: 'Pairs Trading', description: 'Market-neutral pairs strategy', risk: 'Low', returns: '8-15%' },
    { name: 'Quantum ML', description: 'AI-powered prediction strategy', risk: 'Medium', returns: '20-35%' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-8 h-8 text-quantum-primary" />
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-quantum-primary to-quantum-secondary bg-clip-text text-transparent">
            Trading Tools
          </h1>
          <p className="text-muted-foreground">Professional trading calculators and risk management tools</p>
        </div>
      </div>

      <Tabs defaultValue="risk" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="risk">Risk Calculator</TabsTrigger>
          <TabsTrigger value="position">Position Sizing</TabsTrigger>
          <TabsTrigger value="strategies">Strategies</TabsTrigger>
          <TabsTrigger value="optimizer">Portfolio Optimizer</TabsTrigger>
        </TabsList>

        <TabsContent value="risk" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-quantum-primary" />
                  Risk Parameters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="portfolio">Portfolio Value ($)</Label>
                  <Input
                    id="portfolio"
                    value={portfolioValue}
                    onChange={(e) => setPortfolioValue(e.target.value)}
                    placeholder="Enter portfolio value"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Risk Tolerance: {riskLevel[0]}%</Label>
                  <Slider
                    value={riskLevel}
                    onValueChange={setRiskLevel}
                    max={100}
                    step={1}
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="stopLoss">Stop Loss (%)</Label>
                    <Input
                      id="stopLoss"
                      value={stopLoss}
                      onChange={(e) => setStopLoss(e.target.value)}
                      placeholder="5"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="takeProfit">Take Profit (%)</Label>
                    <Input
                      id="takeProfit"
                      value={takeProfit}
                      onChange={(e) => setTakeProfit(e.target.value)}
                      placeholder="15"
                    />
                  </div>
                </div>

                <Button onClick={calculateRisk} className="w-full">
                  Calculate Risk Metrics
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-quantum-secondary" />
                  Risk Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Value at Risk (VaR)</span>
                    <span className="text-xl font-bold text-red-600">${riskMetrics.valueAtRisk.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Sharpe Ratio</span>
                    <span className="text-xl font-bold text-green-600">{riskMetrics.sharpeRatio.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Max Drawdown</span>
                    <span className="text-xl font-bold text-orange-600">{riskMetrics.maxDrawdown.toFixed(1)}%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <span className="font-medium">Beta</span>
                    <span className="text-xl font-bold text-blue-600">{riskMetrics.beta.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="position" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-quantum-primary" />
                  Position Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="symbol">Stock Symbol</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a stock" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="AAPL">AAPL - Apple Inc.</SelectItem>
                      <SelectItem value="GOOGL">GOOGL - Alphabet Inc.</SelectItem>
                      <SelectItem value="TSLA">TSLA - Tesla Inc.</SelectItem>
                      <SelectItem value="MSFT">MSFT - Microsoft Corp.</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="entryPrice">Entry Price ($)</Label>
                  <Input
                    id="entryPrice"
                    placeholder="175.23"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stopPrice">Stop Loss Price ($)</Label>
                  <Input
                    id="stopPrice"
                    placeholder="165.00"
                  />
                </div>

                <Button className="w-full" onClick={calculateRisk}>
                  Calculate Position Size
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-quantum-secondary" />
                  Position Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-quantum-primary/10 rounded-lg border border-quantum-primary/20">
                    <h3 className="font-semibold text-quantum-primary mb-2">Recommended Position</h3>
                    <div className="text-3xl font-bold">{positionSize.recommendedShares} shares</div>
                    <p className="text-sm text-muted-foreground">Maximum recommended shares</p>
                  </div>

                  <div className="p-4 bg-quantum-secondary/10 rounded-lg border border-quantum-secondary/20">
                    <h3 className="font-semibold text-quantum-secondary mb-2">Position Value</h3>
                    <div className="text-3xl font-bold">${positionSize.maxPosition.toLocaleString()}</div>
                    <p className="text-sm text-muted-foreground">Total position value</p>
                  </div>

                  <div className="p-4 bg-quantum-accent/10 rounded-lg border border-quantum-accent/20">
                    <h3 className="font-semibold text-quantum-accent mb-2">Risk Amount</h3>
                    <div className="text-3xl font-bold">${positionSize.riskAmount.toLocaleString()}</div>
                    <p className="text-sm text-muted-foreground">Maximum risk per trade</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="strategies" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {strategies.map((strategy, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{strategy.name}</span>
                    <Badge variant={strategy.risk === 'High' ? 'destructive' : strategy.risk === 'Medium' ? 'default' : 'secondary'}>
                      {strategy.risk} Risk
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{strategy.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-medium">Expected Returns:</span>
                    <span className="text-quantum-primary font-bold">{strategy.returns}</span>
                  </div>
                  <Button className="w-full">
                    Deploy Strategy
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="optimizer" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-quantum-primary" />
                Quantum Portfolio Optimizer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Brain className="w-16 h-16 text-quantum-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Advanced Portfolio Optimization</h3>
                <p className="text-muted-foreground mb-6">
                  Quantum-powered portfolio optimization using advanced algorithms to maximize returns while minimizing risk.
                </p>
                <Button size="lg">
                  Launch Quantum Optimizer
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};