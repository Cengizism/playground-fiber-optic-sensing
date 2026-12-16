import React, { useState, useEffect } from 'react';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "./components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./components/ui/select";
import { Progress } from "./components/ui/progress";
import { Alert, AlertDescription } from "./components/ui/alert";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Activity, Settings, Zap, Users, Database, TrendingUp, AlertTriangle, CheckCircle, Play, Pause, RotateCcw } from "lucide-react";
import { Dashboard } from "./components/Dashboard";
import { QuickStart } from "./components/QuickStart";
import { AdvancedConfig } from "./components/AdvancedConfig";
import { SystemHealth } from "./components/SystemHealth";
import { BatchOperations } from "./components/BatchOperations";

type UserRole = 'noob' | 'rd-engineer' | 'power-user';

const sidebarItems = [
  {
    title: "Dashboard",
    icon: Activity,
    view: "dashboard"
  },
  {
    title: "Quick Start",
    icon: Play,
    view: "quickstart"
  },
  {
    title: "Advanced Config",
    icon: Settings,
    view: "advanced-config"
  },
  {
    title: "System Health",
    icon: AlertTriangle,
    view: "system-health"
  },
  {
    title: "Batch Operations",
    icon: Database,
    view: "batch-operations"
  }
];

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [userRole, setUserRole] = useState<UserRole>('noob');
  const [isAcquiring, setIsAcquiring] = useState(false);
  const [systemStatus, setSystemStatus] = useState<'connected' | 'disconnected' | 'error'>('disconnected');

  // Simulate system connection
  useEffect(() => {
    const timer = setTimeout(() => {
      setSystemStatus('connected');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleRoleChange = (role: UserRole) => {
    setUserRole(role);
    // Redirect to appropriate default view based on role
    if (role === 'noob') {
      setActiveView('quickstart');
    } else if (role === 'rd-engineer') {
      setActiveView('advanced-config');
    } else {
      setActiveView('batch-operations');
    }
  };

  const getStatusColor = () => {
    switch (systemStatus) {
      case 'connected': return 'bg-green-500';
      case 'disconnected': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = () => {
    switch (systemStatus) {
      case 'connected': return 'Connected';
      case 'disconnected': return 'Connecting...';
      case 'error': return 'Error';
      default: return 'Unknown';
    }
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard userRole={userRole} isAcquiring={isAcquiring} systemStatus={systemStatus} />;
      case 'quickstart':
        return <QuickStart onStartAcquisition={() => setIsAcquiring(true)} systemStatus={systemStatus} />;
      case 'advanced-config':
        return <AdvancedConfig userRole={userRole} />;
      case 'system-health':
        return <SystemHealth systemStatus={systemStatus} />;
      case 'batch-operations':
        return <BatchOperations />;
      default:
        return <Dashboard userRole={userRole} isAcquiring={isAcquiring} systemStatus={systemStatus} />;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full bg-background">
        <Sidebar className="border-r">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Fiber Optic Sensing System</SidebarGroupLabel>
              <SidebarGroupContent>
                <div className="px-3 py-2">
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor()}`}></div>
                    <span className="text-sm">{getStatusText()}</span>
                  </div>
                  
                  <div className="mb-4">
                    <label className="text-sm">User Mode:</label>
                    <Select value={userRole} onValueChange={handleRoleChange}>
                      <SelectTrigger className="w-full mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="noob">Beginner</SelectItem>
                        <SelectItem value="rd-engineer">R&D Engineer</SelectItem>
                        <SelectItem value="power-user">Power User</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <SidebarMenu>
                  {sidebarItems.map((item) => (
                    <SidebarMenuItem key={item.view}>
                      <SidebarMenuButton
                        onClick={() => setActiveView(item.view)}
                        isActive={activeView === item.view}
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="border-b px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <h1>Fiber Optic Sensing System</h1>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant={isAcquiring ? "default" : "secondary"}>
                  {isAcquiring ? "Acquiring" : "Idle"}
                </Badge>
                <Button
                  variant={isAcquiring ? "destructive" : "default"}
                  size="sm"
                  onClick={() => setIsAcquiring(!isAcquiring)}
                  disabled={systemStatus !== 'connected'}
                >
                  {isAcquiring ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isAcquiring ? "Stop" : "Start"}
                </Button>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-auto p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}