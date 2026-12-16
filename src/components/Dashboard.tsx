import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Thermometer, Zap, TrendingUp, AlertTriangle, CheckCircle, Eye } from "lucide-react";

interface DashboardProps {
  userRole: 'noob' | 'rd-engineer' | 'power-user';
  isAcquiring: boolean;
  systemStatus: 'connected' | 'disconnected' | 'error';
}

// Mock data generators
const generateWavelengthData = () => {
  const data = [];
  for (let i = 0; i < 50; i++) {
    data.push({
      wavelength: 1550 + i * 0.1,
      intensity: Math.sin(i * 0.2) * 20 + 50 + Math.random() * 5,
      timestamp: Date.now() - (50 - i) * 1000
    });
  }
  return data;
};

const generateSensorData = () => {
  const data = [];
  const now = Date.now();
  for (let i = 0; i < 20; i++) {
    data.push({
      time: new Date(now - (20 - i) * 5000).toLocaleTimeString(),
      temperature: 22 + Math.sin(i * 0.3) * 3 + Math.random() * 0.5,
      strain: 100 + Math.cos(i * 0.2) * 20 + Math.random() * 2,
      pressure: 1013 + Math.sin(i * 0.4) * 5 + Math.random() * 1
    });
  }
  return data;
};

export function Dashboard({ userRole, isAcquiring, systemStatus }: DashboardProps) {
  const [wavelengthData, setWavelengthData] = useState(generateWavelengthData());
  const [sensorData, setSensorData] = useState(generateSensorData());
  const [activeSensors, setActiveSensors] = useState(4);
  const [totalMeasurements, setTotalMeasurements] = useState(1247);

  // Simulate real-time data updates
  useEffect(() => {
    if (!isAcquiring) return;

    const interval = setInterval(() => {
      setWavelengthData(generateWavelengthData());
      setSensorData(prev => {
        const newData = [...prev.slice(1)];
        const lastTemp = prev[prev.length - 1]?.temperature || 22;
        const lastStrain = prev[prev.length - 1]?.strain || 100;
        const lastPressure = prev[prev.length - 1]?.pressure || 1013;
        
        newData.push({
          time: new Date().toLocaleTimeString(),
          temperature: lastTemp + (Math.random() - 0.5) * 0.5,
          strain: lastStrain + (Math.random() - 0.5) * 2,
          pressure: lastPressure + (Math.random() - 0.5) * 1
        });
        return newData;
      });
      setTotalMeasurements(prev => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, [isAcquiring]);

  const getSystemHealthColor = () => {
    if (systemStatus === 'connected' && isAcquiring) return 'text-green-600';
    if (systemStatus === 'connected') return 'text-blue-600';
    if (systemStatus === 'error') return 'text-red-600';
    return 'text-yellow-600';
  };

  const getSystemHealthIcon = () => {
    if (systemStatus === 'connected') return CheckCircle;
    if (systemStatus === 'error') return AlertTriangle;
    return Activity;
  };

  const HealthIcon = getSystemHealthIcon();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>System Dashboard</h2>
          <p className="text-muted-foreground">
            {userRole === 'noob' && "Welcome! Your fiber optic sensing system is ready."}
            {userRole === 'rd-engineer' && "Monitor your experiments and system performance."}
            {userRole === 'power-user' && "System overview and batch operation status."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <HealthIcon className={`w-5 h-5 ${getSystemHealthColor()}`} />
          <span className={getSystemHealthColor()}>
            {systemStatus === 'connected' ? (isAcquiring ? 'Acquiring Data' : 'Ready') : 'System Offline'}
          </span>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Sensors</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{activeSensors}</div>
            <p className="text-xs text-muted-foreground">
              +1 from last session
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Measurements</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalMeasurements.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +12% from last hour
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Average Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">22.4°C</div>
            <p className="text-xs text-muted-foreground">
              ±0.2°C stability
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">System Load</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">67%</div>
            <p className="text-xs text-muted-foreground">
              Optimal performance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Wavelength Spectrum */}
        <Card>
          <CardHeader>
            <CardTitle>Wavelength Spectrum</CardTitle>
            <CardDescription>
              Real-time optical signal intensity across wavelengths
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={wavelengthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="wavelength" 
                  domain={['dataMin', 'dataMax']}
                  type="number"
                  tickFormatter={(value) => `${value.toFixed(1)}nm`}
                />
                <YAxis />
                <Tooltip 
                  labelFormatter={(value) => `${value}nm`}
                  formatter={(value) => [`${value.toFixed(2)} dBm`, 'Intensity']}
                />
                <Area 
                  type="monotone" 
                  dataKey="intensity" 
                  stroke="#8884d8" 
                  fill="#8884d8" 
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sensor Values */}
        <Card>
          <CardHeader>
            <CardTitle>Sensor Measurements</CardTitle>
            <CardDescription>
              Temperature, strain, and pressure over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={sensorData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis yAxisId="temp" orientation="left" />
                <YAxis yAxisId="strain" orientation="right" />
                <Tooltip />
                <Legend />
                <Line 
                  yAxisId="temp"
                  type="monotone" 
                  dataKey="temperature" 
                  stroke="#ff7300" 
                  name="Temperature (°C)"
                  strokeWidth={2}
                />
                <Line 
                  yAxisId="strain"
                  type="monotone" 
                  dataKey="strain" 
                  stroke="#82ca9d" 
                  name="Strain (με)"
                  strokeWidth={2}
                />
                <Line 
                  yAxisId="strain"
                  type="monotone" 
                  dataKey="pressure" 
                  stroke="#8884d8" 
                  name="Pressure (mbar)"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      {userRole === 'noob' && (
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Get started with common tasks
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button variant="outline">Run Basic Test</Button>
            <Button variant="outline">View Tutorial</Button>
            <Button variant="outline">Export Data</Button>
          </CardContent>
        </Card>
      )}

      {userRole === 'rd-engineer' && (
        <Card>
          <CardHeader>
            <CardTitle>Recent Experiments</CardTitle>
            <CardDescription>
              Your latest measurement sessions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 border rounded">
                <div>
                  <div>Temperature Stability Test</div>
                  <div className="text-sm text-muted-foreground">2 hours ago • 3,247 samples</div>
                </div>
                <Badge variant="secondary">Completed</Badge>
              </div>
              <div className="flex items-center justify-between p-2 border rounded">
                <div>
                  <div>Strain Calibration</div>
                  <div className="text-sm text-muted-foreground">5 hours ago • 1,892 samples</div>
                </div>
                <Badge variant="secondary">Completed</Badge>
              </div>
              <div className="flex items-center justify-between p-2 border rounded">
                <div>
                  <div>Multi-Point Measurement</div>
                  <div className="text-sm text-muted-foreground">1 day ago • 8,743 samples</div>
                </div>
                <Badge variant="secondary">Completed</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}