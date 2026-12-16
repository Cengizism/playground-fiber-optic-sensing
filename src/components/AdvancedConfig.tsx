import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { Slider } from "./ui/slider";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { Save, Upload, Download, RotateCcw, Settings, Database, Zap, Eye } from "lucide-react";

interface AdvancedConfigProps {
  userRole: 'noob' | 'rd-engineer' | 'power-user';
}

interface SensorProfile {
  id: string;
  name: string;
  type: 'temperature' | 'strain' | 'pressure' | 'custom';
  wavelength: number;
  sensitivity: number;
  calibrationFactor: number;
  enabled: boolean;
}

export function AdvancedConfig({ userRole }: AdvancedConfigProps) {
  const [activeTab, setActiveTab] = useState('sensors');
  const [sensorProfiles, setSensorProfiles] = useState<SensorProfile[]>([
    {
      id: '1',
      name: 'Temperature Sensor 1',
      type: 'temperature',
      wavelength: 1550.12,
      sensitivity: 0.011,
      calibrationFactor: 1.0,
      enabled: true
    },
    {
      id: '2',
      name: 'Strain Gauge A',
      type: 'strain',
      wavelength: 1550.48,
      sensitivity: 1.2,
      calibrationFactor: 0.98,
      enabled: true
    },
    {
      id: '3',
      name: 'Pressure Cell',
      type: 'pressure',
      wavelength: 1551.02,
      sensitivity: 0.0045,
      calibrationFactor: 1.02,
      enabled: false
    }
  ]);

  const [acquisitionConfig, setAcquisitionConfig] = useState({
    samplingRate: 1000,
    averagingFactor: 10,
    triggerMode: 'continuous',
    wavelengthRange: { min: 1545, max: 1555 },
    resolution: 0.001,
    enableRawLogging: true,
    dataFormat: 'hdf5'
  });

  const [calibrationConfig, setCalibrationConfig] = useState({
    autoCalibration: true,
    calibrationInterval: 24,
    referenceTemperature: 20,
    referencePressure: 1013.25,
    zeroCrossCalibration: false
  });

  const handleSensorUpdate = (id: string, field: string, value: any) => {
    setSensorProfiles(prev => 
      prev.map(sensor => 
        sensor.id === id ? { ...sensor, [field]: value } : sensor
      )
    );
  };

  const addNewSensor = () => {
    const newSensor: SensorProfile = {
      id: Date.now().toString(),
      name: `New Sensor ${sensorProfiles.length + 1}`,
      type: 'custom',
      wavelength: 1550.0,
      sensitivity: 1.0,
      calibrationFactor: 1.0,
      enabled: false
    };
    setSensorProfiles(prev => [...prev, newSensor]);
  };

  const exportConfig = () => {
    const config = {
      sensors: sensorProfiles,
      acquisition: acquisitionConfig,
      calibration: calibrationConfig
    };
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sensor-config.json';
    a.click();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>Advanced Configuration</h2>
          <p className="text-muted-foreground">
            Configure sensors, acquisition parameters, and system settings
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Upload className="w-4 h-4 mr-2" />
            Import Config
          </Button>
          <Button variant="outline" size="sm" onClick={exportConfig}>
            <Download className="w-4 h-4 mr-2" />
            Export Config
          </Button>
          <Button size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sensors">Sensor Setup</TabsTrigger>
          <TabsTrigger value="acquisition">Acquisition</TabsTrigger>
          <TabsTrigger value="calibration">Calibration</TabsTrigger>
          <TabsTrigger value="logging">Data & Logging</TabsTrigger>
        </TabsList>

        <TabsContent value="sensors" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3>Sensor Configuration</h3>
            <Button onClick={addNewSensor} size="sm">
              Add Sensor
            </Button>
          </div>

          <div className="grid gap-4">
            {sensorProfiles.map((sensor) => (
              <Card key={sensor.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Switch
                        checked={sensor.enabled}
                        onCheckedChange={(checked) => handleSensorUpdate(sensor.id, 'enabled', checked)}
                      />
                      <div>
                        <CardTitle className="text-lg">{sensor.name}</CardTitle>
                        <CardDescription>
                          {sensor.type.charAt(0).toUpperCase() + sensor.type.slice(1)} sensor
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant={sensor.enabled ? "default" : "secondary"}>
                      {sensor.enabled ? "Active" : "Disabled"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor={`name-${sensor.id}`}>Sensor Name</Label>
                      <Input
                        id={`name-${sensor.id}`}
                        value={sensor.name}
                        onChange={(e) => handleSensorUpdate(sensor.id, 'name', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor={`type-${sensor.id}`}>Type</Label>
                      <Select
                        value={sensor.type}
                        onValueChange={(value) => handleSensorUpdate(sensor.id, 'type', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="temperature">Temperature</SelectItem>
                          <SelectItem value="strain">Strain</SelectItem>
                          <SelectItem value="pressure">Pressure</SelectItem>
                          <SelectItem value="custom">Custom</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor={`wavelength-${sensor.id}`}>Center Wavelength (nm)</Label>
                      <Input
                        id={`wavelength-${sensor.id}`}
                        type="number"
                        step="0.001"
                        value={sensor.wavelength}
                        onChange={(e) => handleSensorUpdate(sensor.id, 'wavelength', parseFloat(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor={`sensitivity-${sensor.id}`}>Sensitivity</Label>
                      <Input
                        id={`sensitivity-${sensor.id}`}
                        type="number"
                        step="0.001"
                        value={sensor.sensitivity}
                        onChange={(e) => handleSensorUpdate(sensor.id, 'sensitivity', parseFloat(e.target.value))}
                      />
                    </div>
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`calibration-${sensor.id}`}>Calibration Factor</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          id={`calibration-${sensor.id}`}
                          type="number"
                          step="0.01"
                          value={sensor.calibrationFactor}
                          onChange={(e) => handleSensorUpdate(sensor.id, 'calibrationFactor', parseFloat(e.target.value))}
                        />
                        <Button variant="outline" size="sm">
                          Calibrate
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label>Signal Quality</Label>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="h-2 bg-green-500 rounded flex-1"></div>
                        <span className="text-sm">Excellent</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="acquisition" className="space-y-4">
          <h3>Acquisition Parameters</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sampling Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Sampling Rate (Hz)</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <Slider
                      value={[acquisitionConfig.samplingRate]}
                      onValueChange={([value]) => setAcquisitionConfig(prev => ({ ...prev, samplingRate: value }))}
                      max={10000}
                      min={1}
                      step={1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={acquisitionConfig.samplingRate}
                      onChange={(e) => setAcquisitionConfig(prev => ({ ...prev, samplingRate: parseInt(e.target.value) }))}
                      className="w-20"
                    />
                  </div>
                </div>

                <div>
                  <Label>Averaging Factor</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <Slider
                      value={[acquisitionConfig.averagingFactor]}
                      onValueChange={([value]) => setAcquisitionConfig(prev => ({ ...prev, averagingFactor: value }))}
                      max={1000}
                      min={1}
                      step={1}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      value={acquisitionConfig.averagingFactor}
                      onChange={(e) => setAcquisitionConfig(prev => ({ ...prev, averagingFactor: parseInt(e.target.value) }))}
                      className="w-20"
                    />
                  </div>
                </div>
                
                <div>
                  <Label>Trigger Mode</Label>
                  <Select
                    value={acquisitionConfig.triggerMode}
                    onValueChange={(value) => setAcquisitionConfig(prev => ({ ...prev, triggerMode: value }))}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="continuous">Continuous</SelectItem>
                      <SelectItem value="triggered">External Trigger</SelectItem>
                      <SelectItem value="manual">Manual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Wavelength Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Wavelength Range (nm)</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div>
                      <Label className="text-sm text-muted-foreground">Min</Label>
                      <Input
                        type="number"
                        step="0.001"
                        value={acquisitionConfig.wavelengthRange.min}
                        onChange={(e) => setAcquisitionConfig(prev => ({
                          ...prev,
                          wavelengthRange: { ...prev.wavelengthRange, min: parseFloat(e.target.value) }
                        }))}
                      />
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Max</Label>
                      <Input
                        type="number"
                        step="0.001"
                        value={acquisitionConfig.wavelengthRange.max}
                        onChange={(e) => setAcquisitionConfig(prev => ({
                          ...prev,
                          wavelengthRange: { ...prev.wavelengthRange, max: parseFloat(e.target.value) }
                        }))}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Resolution (nm)</Label>
                  <Input
                    type="number"
                    step="0.0001"
                    value={acquisitionConfig.resolution}
                    onChange={(e) => setAcquisitionConfig(prev => ({ ...prev, resolution: parseFloat(e.target.value) }))}
                    className="mt-2"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label>Enable Raw Data Logging</Label>
                  <Switch
                    checked={acquisitionConfig.enableRawLogging}
                    onCheckedChange={(checked) => setAcquisitionConfig(prev => ({ ...prev, enableRawLogging: checked }))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="calibration" className="space-y-4">
          <h3>Calibration Settings</h3>
          
          <Card>
            <CardHeader>
              <CardTitle>Auto-Calibration</CardTitle>
              <CardDescription>
                Configure automatic calibration routines
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Enable Auto-Calibration</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically calibrate sensors at regular intervals
                  </p>
                </div>
                <Switch
                  checked={calibrationConfig.autoCalibration}
                  onCheckedChange={(checked) => setCalibrationConfig(prev => ({ ...prev, autoCalibration: checked }))}
                />
              </div>

              {calibrationConfig.autoCalibration && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <div>
                    <Label>Calibration Interval (hours)</Label>
                    <Input
                      type="number"
                      value={calibrationConfig.calibrationInterval}
                      onChange={(e) => setCalibrationConfig(prev => ({ ...prev, calibrationInterval: parseInt(e.target.value) }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label>Reference Temperature (°C)</Label>
                    <Input
                      type="number"
                      step="0.1"
                      value={calibrationConfig.referenceTemperature}
                      onChange={(e) => setCalibrationConfig(prev => ({ ...prev, referenceTemperature: parseFloat(e.target.value) }))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label>Reference Pressure (mbar)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={calibrationConfig.referencePressure}
                      onChange={(e) => setCalibrationConfig(prev => ({ ...prev, referencePressure: parseFloat(e.target.value) }))}
                      className="mt-2"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Manual Calibration</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Zero Calibration
                </Button>
                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Span Calibration
                </Button>
                <Button variant="outline">
                  <Database className="w-4 h-4 mr-2" />
                  Full Calibration
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logging" className="space-y-4">
          <h3>Data & Logging Configuration</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Data Format</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Output Format</Label>
                  <Select
                    value={acquisitionConfig.dataFormat}
                    onValueChange={(value) => setAcquisitionConfig(prev => ({ ...prev, dataFormat: value }))}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hdf5">HDF5</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                      <SelectItem value="binary">Binary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Include Raw Wavelength Data</Label>
                    <p className="text-sm text-muted-foreground">
                      Store unprocessed optical spectrum
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Include Metadata</Label>
                    <p className="text-sm text-muted-foreground">
                      Configuration and system info
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Integration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <Database className="h-4 w-4" />
                  <AlertDescription>
                    All GUI settings are automatically mapped to API parameters. 
                    Use the API documentation for programmatic access.
                  </AlertDescription>
                </Alert>

                <div>
                  <Label>API Endpoint</Label>
                  <Input 
                    readOnly 
                    value="http://localhost:8080/api/v1" 
                    className="mt-2 bg-muted"
                  />
                </div>

                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full">
                    Generate API Script
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    View API Documentation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}