import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { CheckCircle, Circle, Play, Wifi, Eye, Download, AlertTriangle } from "lucide-react";

interface QuickStartProps {
  onStartAcquisition: () => void;
  systemStatus: 'connected' | 'disconnected' | 'error';
}

const steps = [
  {
    id: 1,
    title: "Connect System",
    description: "Ensure your fiber optic sensing system is connected",
    icon: Wifi
  },
  {
    id: 2,
    title: "Auto-Detect Sensors",
    description: "Automatically detect connected fiber sensors",
    icon: Eye
  },
  {
    id: 3,
    title: "Run Measurement",
    description: "Start your first measurement with default settings",
    icon: Play
  },
  {
    id: 4,
    title: "View Results",
    description: "Review and export your measurement data",
    icon: Download
  }
];

export function QuickStart({ onStartAcquisition, systemStatus }: QuickStartProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [autoDetectComplete, setAutoDetectComplete] = useState(false);
  const [measurementComplete, setMeasurementComplete] = useState(false);
  const [detectedSensors, setDetectedSensors] = useState<any[]>([]);

  const handleAutoDetect = () => {
    // Simulate sensor detection
    setTimeout(() => {
      setDetectedSensors([
        { id: 1, type: 'Temperature', location: 'Channel 1', wavelength: '1550.12 nm', status: 'Good' },
        { id: 2, type: 'Strain', location: 'Channel 2', wavelength: '1550.48 nm', status: 'Good' },
        { id: 3, type: 'Pressure', location: 'Channel 3', wavelength: '1551.02 nm', status: 'Weak Signal' }
      ]);
      setAutoDetectComplete(true);
      setCurrentStep(3);
    }, 2000);
  };

  const handleStartMeasurement = () => {
    onStartAcquisition();
    setTimeout(() => {
      setMeasurementComplete(true);
      setCurrentStep(4);
    }, 5000);
  };

  const getStepStatus = (stepId: number) => {
    if (stepId === 1) return systemStatus === 'connected' ? 'completed' : 'pending';
    if (stepId === 2) return autoDetectComplete ? 'completed' : (currentStep >= 2 ? 'active' : 'pending');
    if (stepId === 3) return measurementComplete ? 'completed' : (currentStep >= 3 ? 'active' : 'pending');
    if (stepId === 4) return currentStep >= 4 ? 'active' : 'pending';
    return 'pending';
  };

  const getStepIcon = (stepId: number) => {
    const status = getStepStatus(stepId);
    const StepIcon = steps.find(s => s.id === stepId)?.icon || Circle;
    
    if (status === 'completed') {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
    
    if (status === 'active') {
      return <StepIcon className="w-5 h-5 text-blue-600" />;
    }
    
    return <Circle className="w-5 h-5 text-gray-400" />;
  };

  const calculateProgress = () => {
    let completed = 0;
    if (systemStatus === 'connected') completed += 25;
    if (autoDetectComplete) completed += 25;
    if (measurementComplete) completed += 25;
    if (currentStep >= 4) completed += 25;
    return completed;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center">
        <h2>Welcome to Fiber Optic Sensing</h2>
        <p className="text-muted-foreground">
          Follow these simple steps to run your first measurement
        </p>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm">Setup Progress</span>
            <span className="text-sm">{calculateProgress()}% Complete</span>
          </div>
          <Progress value={calculateProgress()} className="w-full" />
        </CardContent>
      </Card>

      {/* Steps */}
      <div className="grid gap-4">
        {steps.map((step) => {
          const status = getStepStatus(step.id);
          
          return (
            <Card key={step.id} className={`${status === 'active' ? 'ring-2 ring-blue-500' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  {getStepIcon(step.id)}
                  <div className="flex-1">
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </div>
                  <Badge variant={status === 'completed' ? 'default' : status === 'active' ? 'secondary' : 'outline'}>
                    {status === 'completed' ? 'Done' : status === 'active' ? 'Active' : 'Pending'}
                  </Badge>
                </div>
              </CardHeader>
              
              {step.id === 1 && (
                <CardContent>
                  {systemStatus === 'connected' ? (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        System is connected and ready!
                      </AlertDescription>
                    </Alert>
                  ) : systemStatus === 'error' ? (
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Connection error. Please check your hardware connection.
                      </AlertDescription>
                    </Alert>
                  ) : (
                    <Alert>
                      <AlertDescription>
                        Connecting to system... Please wait.
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              )}

              {step.id === 2 && status !== 'pending' && (
                <CardContent>
                  {!autoDetectComplete ? (
                    <div>
                      <p className="mb-4 text-sm text-muted-foreground">
                        Click to automatically detect connected sensors
                      </p>
                      <Button 
                        onClick={handleAutoDetect} 
                        disabled={systemStatus !== 'connected'}
                      >
                        Auto-Detect Sensors
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <p className="mb-4">Detected {detectedSensors.length} sensors:</p>
                      <div className="grid gap-2">
                        {detectedSensors.map((sensor) => (
                          <div key={sensor.id} className="flex items-center justify-between p-3 border rounded">
                            <div>
                              <div className="font-medium">{sensor.type} Sensor</div>
                              <div className="text-sm text-muted-foreground">
                                {sensor.location} • {sensor.wavelength}
                              </div>
                            </div>
                            <Badge variant={sensor.status === 'Good' ? 'default' : 'destructive'}>
                              {sensor.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              )}

              {step.id === 3 && status !== 'pending' && (
                <CardContent>
                  {!measurementComplete ? (
                    <div>
                      <p className="mb-4 text-sm text-muted-foreground">
                        Start measurement with optimized default settings
                      </p>
                      <Button 
                        onClick={handleStartMeasurement}
                        disabled={!autoDetectComplete}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start Measurement
                      </Button>
                    </div>
                  ) : (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Measurement completed successfully! Collected 1,247 data points.
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              )}

              {step.id === 4 && status !== 'pending' && (
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 border rounded">
                        <div className="text-lg">22.4°C</div>
                        <div className="text-sm text-muted-foreground">Avg Temperature</div>
                      </div>
                      <div className="p-3 border rounded">
                        <div className="text-lg">103.2 με</div>
                        <div className="text-sm text-muted-foreground">Strain</div>
                      </div>
                      <div className="p-3 border rounded">
                        <div className="text-lg">1013 mbar</div>
                        <div className="text-sm text-muted-foreground">Pressure</div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Export CSV
                      </Button>
                      <Button variant="outline">
                        <Download className="w-4 h-4 mr-2" />
                        Export PDF Report
                      </Button>
                      <Button>
                        Run Another Test
                      </Button>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Tips */}
      <Card>
        <CardHeader>
          <CardTitle>💡 Quick Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>• Your system automatically saves all measurements</li>
            <li>• Use the Dashboard to monitor real-time data</li>
            <li>• Switch to R&D Engineer mode for advanced configuration</li>
            <li>• Check System Health for diagnostics and troubleshooting</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}