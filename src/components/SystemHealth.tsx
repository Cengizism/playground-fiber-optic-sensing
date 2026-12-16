import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  Activity, 
  Thermometer, 
  Cpu, 
  HardDrive, 
  Wifi, 
  RefreshCw, 
  Download,
  Eye,
  Zap
} from "lucide-react";

interface SystemHealthProps {
  systemStatus: 'connected' | 'disconnected' | 'error';
}

interface LogEntry {
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  component: string;
}

interface HealthMetric {
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  threshold: { warning: number; critical: number };
}

export function SystemHealth({ systemStatus }: SystemHealthProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [refreshing, setRefreshing] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      timestamp: new Date().toISOString(),
      level: 'info',
      message: 'System initialization completed',
      component: 'Core'
    },
    {
      timestamp: new Date(Date.now() - 60000).toISOString(),
      level: 'info',
      message: 'Sensor calibration successful',
      component: 'Sensors'
    },
    {
      timestamp: new Date(Date.now() - 120000).toISOString(),
      level: 'warning',
      message: 'Temperature sensor signal strength low',
      component: 'Hardware'
    },
    {
      timestamp: new Date(Date.now() - 180000).toISOString(),
      level: 'error',
      message: 'Failed to connect to sensor channel 3',
      component: 'Network'
    }
  ]);

  const [healthMetrics, setHealthMetrics] = useState<HealthMetric[]>([
    {
      name: 'CPU Usage',
      value: 34,
      unit: '%',
      status: 'good',
      threshold: { warning: 70, critical: 90 }
    },
    {
      name: 'Memory Usage',
      value: 67,
      unit: '%',
      status: 'good',
      threshold: { warning: 80, critical: 95 }
    },
    {
      name: 'Disk Usage',
      value: 45,
      unit: '%',
      status: 'good',
      threshold: { warning: 85, critical: 95 }
    },
    {
      name: 'System Temperature',
      value: 42,
      unit: '°C',
      status: 'good',
      threshold: { warning: 60, critical: 75 }
    },
    {
      name: 'Optical Power',
      value: -15.2,
      unit: 'dBm',
      status: 'good',
      threshold: { warning: -20, critical: -25 }
    },
    {
      name: 'Signal-to-Noise Ratio',
      value: 45,
      unit: 'dB',
      status: 'good',
      threshold: { warning: 30, critical: 20 }
    }
  ]);

  const [performanceData, setPerformanceData] = useState(() => {
    const data = [];
    for (let i = 0; i < 24; i++) {
      data.push({
        hour: i,
        cpu: Math.random() * 60 + 20,
        memory: Math.random() * 40 + 40,
        network: Math.random() * 100 + 50
      });
    }
    return data;
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate refresh delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update metrics with slight variations
    setHealthMetrics(prev => prev.map(metric => ({
      ...metric,
      value: metric.value + (Math.random() - 0.5) * 5,
      status: metric.value > metric.threshold.critical ? 'critical' : 
              metric.value > metric.threshold.warning ? 'warning' : 'good'
    })));
    
    setRefreshing(false);
  };

  const getStatusIcon = (status: 'good' | 'warning' | 'critical') => {
    switch (status) {
      case 'good': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'critical': return <XCircle className="w-4 h-4 text-red-600" />;
    }
  };

  const getStatusColor = (status: 'good' | 'warning' | 'critical') => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
    }
  };

  const getLogLevelColor = (level: 'info' | 'warning' | 'error') => {
    switch (level) {
      case 'info': return 'text-blue-600';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
    }
  };

  const overallHealth = () => {
    const criticalCount = healthMetrics.filter(m => m.status === 'critical').length;
    const warningCount = healthMetrics.filter(m => m.status === 'warning').length;
    
    if (criticalCount > 0) return 'critical';
    if (warningCount > 0) return 'warning';
    return 'good';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>System Health & Diagnostics</h2>
          <p className="text-muted-foreground">
            Monitor system performance and diagnose issues
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Overall Status */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {getStatusIcon(overallHealth())}
              <div>
                <h3 className={`text-xl ${getStatusColor(overallHealth())}`}>
                  System Status: {overallHealth().charAt(0).toUpperCase() + overallHealth().slice(1)}
                </h3>
                <p className="text-muted-foreground">
                  Last updated: {new Date().toLocaleString()}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl">
                {healthMetrics.filter(m => m.status === 'good').length}/{healthMetrics.length}
              </div>
              <p className="text-sm text-muted-foreground">Systems Normal</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="diagnostics">Diagnostics</TabsTrigger>
          <TabsTrigger value="logs">System Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {healthMetrics.map((metric, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{metric.name}</CardTitle>
                    {getStatusIcon(metric.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-end gap-1">
                      <span className="text-2xl">{metric.value.toFixed(1)}</span>
                      <span className="text-muted-foreground">{metric.unit}</span>
                    </div>
                    <Progress 
                      value={Math.abs(metric.value)} 
                      className="h-2"
                    />
                    <div className="text-xs text-muted-foreground">
                      Warning: {metric.threshold.warning}{metric.unit} | 
                      Critical: {metric.threshold.critical}{metric.unit}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Hardware Status */}
          <Card>
            <CardHeader>
              <CardTitle>Hardware Components</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center gap-3">
                      <Cpu className="w-5 h-5" />
                      <div>
                        <div>Processing Unit</div>
                        <div className="text-sm text-muted-foreground">Intel i7-12700K</div>
                      </div>
                    </div>
                    <Badge variant="default">Online</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center gap-3">
                      <HardDrive className="w-5 h-5" />
                      <div>
                        <div>Storage</div>
                        <div className="text-sm text-muted-foreground">1TB NVMe SSD</div>
                      </div>
                    </div>
                    <Badge variant="default">Healthy</Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center gap-3">
                      <Wifi className="w-5 h-5" />
                      <div>
                        <div>Network Interface</div>
                        <div className="text-sm text-muted-foreground">Gigabit Ethernet</div>
                      </div>
                    </div>
                    <Badge variant="default">Connected</Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div className="flex items-center gap-3">
                      <Eye className="w-5 h-5" />
                      <div>
                        <div>Optical Interrogator</div>
                        <div className="text-sm text-muted-foreground">FiberSense Pro 4000</div>
                      </div>
                    </div>
                    <Badge variant="secondary">Calibrating</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Trends (24 Hours)</CardTitle>
              <CardDescription>
                System resource utilization over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="hour" 
                    tickFormatter={(value) => `${value}:00`}
                  />
                  <YAxis />
                  <Tooltip 
                    labelFormatter={(value) => `Time: ${value}:00`}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="cpu" 
                    stroke="#8884d8" 
                    name="CPU Usage (%)"
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="memory" 
                    stroke="#82ca9d" 
                    name="Memory Usage (%)"
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="network" 
                    stroke="#ffc658" 
                    name="Network Usage (Mbps)"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Sensor Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span>Data Acquisition Rate</span>
                      <span>1,247 Hz</span>
                    </div>
                    <Progress value={85} />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span>Signal Quality</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span>Processing Efficiency</span>
                      <span>78%</span>
                    </div>
                    <Progress value={78} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Throughput</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl">2.4 GB/h</div>
                    <p className="text-muted-foreground">Current throughput</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 border rounded">
                      <div className="text-xl">58.2 GB</div>
                      <p className="text-sm text-muted-foreground">Today</p>
                    </div>
                    <div className="p-3 border rounded">
                      <div className="text-xl">1.7 TB</div>
                      <p className="text-sm text-muted-foreground">This month</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="diagnostics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Diagnostics</CardTitle>
              <CardDescription>
                Run diagnostic tests and system checks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="h-16 flex-col">
                  <Zap className="w-6 h-6 mb-2" />
                  <span>Optical System Test</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col">
                  <Activity className="w-6 h-6 mb-2" />
                  <span>Signal Quality Check</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col">
                  <Thermometer className="w-6 h-6 mb-2" />
                  <span>Temperature Calibration</span>
                </Button>
                <Button variant="outline" className="h-16 flex-col">
                  <Wifi className="w-6 h-6 mb-2" />
                  <span>Network Connectivity</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sensor Diagnostics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div className="p-4 border rounded">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <div>Channel 1</div>
                    <div className="text-sm text-muted-foreground">Temperature</div>
                  </div>
                  <div className="p-4 border rounded">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <div>Channel 2</div>
                    <div className="text-sm text-muted-foreground">Strain</div>
                  </div>
                  <div className="p-4 border rounded">
                    <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                    <div>Channel 3</div>
                    <div className="text-sm text-muted-foreground">Pressure</div>
                  </div>
                  <div className="p-4 border rounded">
                    <XCircle className="w-8 h-8 mx-auto mb-2 text-red-600" />
                    <div>Channel 4</div>
                    <div className="text-sm text-muted-foreground">Offline</div>
                  </div>
                </div>
                
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Channel 3 showing weak signal strength. Consider checking fiber connection.
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>System Logs</CardTitle>
                  <CardDescription>
                    Recent system events and messages
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export Logs
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-2">
                  {logs.map((log, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 border rounded">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        log.level === 'error' ? 'bg-red-500' :
                        log.level === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-sm ${getLogLevelColor(log.level)}`}>
                            {log.level.toUpperCase()}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {log.component}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(log.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-sm">{log.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}