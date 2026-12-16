import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { Checkbox } from "./ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { 
  Upload, 
  Download, 
  Settings, 
  Play, 
  Pause, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  Server,
  Database,
  Wifi,
  RotateCcw,
  FileText,
  Clock
} from "lucide-react";

interface Device {
  id: string;
  name: string;
  ipAddress: string;
  status: 'online' | 'offline' | 'configuring' | 'measuring';
  lastSync: string;
  firmwareVersion: string;
  sensorCount: number;
  location: string;
}

interface BatchJob {
  id: string;
  name: string;
  type: 'configuration' | 'calibration' | 'measurement' | 'firmware';
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress: number;
  devices: string[];
  startTime?: string;
  endTime?: string;
}

export function BatchOperations() {
  const [activeTab, setActiveTab] = useState('devices');
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const [devices, setDevices] = useState<Device[]>([
    {
      id: 'dev-001',
      name: 'Sensor Array Alpha',
      ipAddress: '192.168.1.101',
      status: 'online',
      lastSync: '2 minutes ago',
      firmwareVersion: '2.1.4',
      sensorCount: 8,
      location: 'Building A - Floor 1'
    },
    {
      id: 'dev-002',
      name: 'Sensor Array Beta',
      ipAddress: '192.168.1.102',
      status: 'measuring',
      lastSync: '5 minutes ago',
      firmwareVersion: '2.1.4',
      sensorCount: 12,
      location: 'Building A - Floor 2'
    },
    {
      id: 'dev-003',
      name: 'Sensor Array Gamma',
      ipAddress: '192.168.1.103',
      status: 'offline',
      lastSync: '2 hours ago',
      firmwareVersion: '2.1.3',
      sensorCount: 6,
      location: 'Building B - Floor 1'
    },
    {
      id: 'dev-004',
      name: 'Sensor Array Delta',
      ipAddress: '192.168.1.104',
      status: 'configuring',
      lastSync: '1 minute ago',
      firmwareVersion: '2.1.4',
      sensorCount: 10,
      location: 'Building B - Floor 2'
    }
  ]);

  const [batchJobs, setBatchJobs] = useState<BatchJob[]>([
    {
      id: 'job-001',
      name: 'Morning Calibration Routine',
      type: 'calibration',
      status: 'completed',
      progress: 100,
      devices: ['dev-001', 'dev-002'],
      startTime: '08:00 AM',
      endTime: '08:45 AM'
    },
    {
      id: 'job-002',
      name: 'Configuration Update',
      type: 'configuration',
      status: 'running',
      progress: 65,
      devices: ['dev-004'],
      startTime: '09:15 AM'
    },
    {
      id: 'job-003',
      name: 'Firmware Update v2.1.4',
      type: 'firmware',
      status: 'pending',
      progress: 0,
      devices: ['dev-003']
    }
  ]);

  const handleDeviceSelection = (deviceId: string, checked: boolean) => {
    if (checked) {
      setSelectedDevices(prev => [...prev, deviceId]);
    } else {
      setSelectedDevices(prev => prev.filter(id => id !== deviceId));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedDevices(devices.map(d => d.id));
    } else {
      setSelectedDevices([]);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'offline': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'configuring': 
      case 'measuring': return <Settings className="w-4 h-4 text-blue-600 animate-spin" />;
      default: return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'default';
      case 'offline': return 'destructive';
      case 'measuring': return 'secondary';
      case 'configuring': return 'outline';
      default: return 'outline';
    }
  };

  const getJobStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'default';
      case 'running': return 'secondary';
      case 'failed': return 'destructive';
      case 'pending': return 'outline';
      default: return 'outline';
    }
  };

  const createBatchJob = (type: 'configuration' | 'calibration' | 'measurement' | 'firmware') => {
    if (selectedDevices.length === 0) {
      alert('Please select at least one device');
      return;
    }

    const newJob: BatchJob = {
      id: `job-${Date.now()}`,
      name: `${type.charAt(0).toUpperCase() + type.slice(1)} - ${new Date().toLocaleString()}`,
      type,
      status: 'pending',
      progress: 0,
      devices: [...selectedDevices]
    };

    setBatchJobs(prev => [newJob, ...prev]);
    
    // Simulate job progression
    setTimeout(() => {
      setBatchJobs(prev => prev.map(job => 
        job.id === newJob.id ? { ...job, status: 'running', startTime: new Date().toLocaleTimeString() } : job
      ));
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Batch Operations</h2>
          <p className="text-muted-foreground">
            Manage multiple devices and automate system operations
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Import Template
          </Button>
          <Button variant="outline" size="sm">
            <FileText className="w-4 h-4 mr-2" />
            Create Report
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="devices">Device Management</TabsTrigger>
          <TabsTrigger value="jobs">Batch Jobs</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
        </TabsList>

        <TabsContent value="devices" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Connected Devices</CardTitle>
                  <CardDescription>
                    Manage and monitor fiber optic sensing devices
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    {devices.filter(d => d.status === 'online').length} online
                  </Badge>
                  <Badge variant="outline">
                    {selectedDevices.length} selected
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedDevices.length === devices.length}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>Device</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>IP Address</TableHead>
                    <TableHead>Sensors</TableHead>
                    <TableHead>Firmware</TableHead>
                    <TableHead>Last Sync</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {devices.map((device) => (
                    <TableRow key={device.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedDevices.includes(device.id)}
                          onCheckedChange={(checked) => handleDeviceSelection(device.id, checked as boolean)}
                        />
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{device.name}</div>
                          <div className="text-sm text-muted-foreground">{device.location}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(device.status)}
                          <Badge variant={getStatusColor(device.status) as any}>
                            {device.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>{device.ipAddress}</TableCell>
                      <TableCell>{device.sensorCount}</TableCell>
                      <TableCell>{device.firmwareVersion}</TableCell>
                      <TableCell>{device.lastSync}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="sm">
                            <Settings className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <RotateCcw className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Batch Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Batch Actions</CardTitle>
              <CardDescription>
                Perform operations on selected devices ({selectedDevices.length} selected)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button 
                  variant="outline" 
                  onClick={() => createBatchJob('configuration')}
                  disabled={selectedDevices.length === 0}
                  className="h-16 flex-col"
                >
                  <Settings className="w-6 h-6 mb-2" />
                  Configure
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => createBatchJob('calibration')}
                  disabled={selectedDevices.length === 0}
                  className="h-16 flex-col"
                >
                  <RotateCcw className="w-6 h-6 mb-2" />
                  Calibrate
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => createBatchJob('measurement')}
                  disabled={selectedDevices.length === 0}
                  className="h-16 flex-col"
                >
                  <Play className="w-6 h-6 mb-2" />
                  Start Measurement
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => createBatchJob('firmware')}
                  disabled={selectedDevices.length === 0}
                  className="h-16 flex-col"
                >
                  <Upload className="w-6 h-6 mb-2" />
                  Update Firmware
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jobs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Batch Job Queue</CardTitle>
              <CardDescription>
                Monitor and manage batch operations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {batchJobs.map((job) => (
                  <Card key={job.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4>{job.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {job.type.charAt(0).toUpperCase() + job.type.slice(1)} • {job.devices.length} devices
                          </p>
                        </div>
                        <Badge variant={getJobStatusColor(job.status) as any}>
                          {job.status}
                        </Badge>
                      </div>
                      
                      {job.status === 'running' && (
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm">Progress</span>
                            <span className="text-sm">{job.progress}%</span>
                          </div>
                          <Progress value={job.progress} />
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div>
                          {job.startTime && `Started: ${job.startTime}`}
                          {job.endTime && ` • Completed: ${job.endTime}`}
                        </div>
                        <div className="flex items-center gap-2">
                          {job.status === 'running' && (
                            <Button variant="ghost" size="sm">
                              <Pause className="w-4 h-4" />
                            </Button>
                          )}
                          <Button variant="ghost" size="sm">
                            <FileText className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configuration Templates</CardTitle>
              <CardDescription>
                Save and reuse device configurations across multiple systems
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Temperature Monitoring</CardTitle>
                    <CardDescription>
                      Standard temperature sensing configuration
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>• 8 temperature sensors</div>
                      <div>• 1kHz sampling rate</div>
                      <div>• Auto-calibration enabled</div>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <Button variant="outline" size="sm">Apply</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Strain Measurement</CardTitle>
                    <CardDescription>
                      High-precision strain gauge setup
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>• 12 strain sensors</div>
                      <div>• 2kHz sampling rate</div>
                      <div>• Raw data logging</div>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <Button variant="outline" size="sm">Apply</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Multi-Parameter</CardTitle>
                    <CardDescription>
                      Combined temperature, strain, and pressure
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div>• Mixed sensor types</div>
                      <div>• Variable sampling rates</div>
                      <div>• Advanced triggering</div>
                    </div>
                    <div className="flex items-center gap-2 mt-4">
                      <Button variant="outline" size="sm">Apply</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-6">
                <Button>
                  <Upload className="w-4 h-4 mr-2" />
                  Create New Template
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="automation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Automated Workflows</CardTitle>
              <CardDescription>
                Schedule and automate routine operations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4>Daily Calibration</h4>
                        <p className="text-sm text-muted-foreground">
                          Run calibration on all devices every morning at 8:00 AM
                        </p>
                      </div>
                      <Badge variant="default">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Next run: Tomorrow 8:00 AM</span>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">Edit</Button>
                        <Button variant="ghost" size="sm">Disable</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4>Weekly Health Check</h4>
                        <p className="text-sm text-muted-foreground">
                          Comprehensive system diagnostics every Sunday
                        </p>
                      </div>
                      <Badge variant="default">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Next run: Sunday 6:00 PM</span>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">Edit</Button>
                        <Button variant="ghost" size="sm">Disable</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4>Data Backup</h4>
                        <p className="text-sm text-muted-foreground">
                          Export and backup measurement data nightly
                        </p>
                      </div>
                      <Badge variant="secondary">Paused</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Last run: 3 days ago</span>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">Edit</Button>
                        <Button variant="ghost" size="sm">Enable</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="mt-6">
                <Button>
                  <Clock className="w-4 h-4 mr-2" />
                  Create Workflow
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}