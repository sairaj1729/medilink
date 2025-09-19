import { useState } from "react";
import { 
  Upload, 
  Download, 
  RefreshCw, 
  Database, 
  History, 
  Settings,
  FileSpreadsheet,
  CheckCircle,
  AlertTriangle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Mock data for admin operations
const mockVersions = [
  {
    id: 1,
    version: "1.2.0",
    date: "2024-01-15",
    type: "NAMASTE Update",
    status: "active",
    changes: 150,
    description: "Added new Ayurvedic terminology mappings"
  },
  {
    id: 2,
    version: "1.1.0", 
    date: "2024-01-10",
    type: "ICD-11 Sync",
    status: "archived",
    changes: 85,
    description: "WHO ICD-11 quarterly update synchronization"
  }
];

const mockLogs = [
  {
    id: 1,
    timestamp: "2024-01-15 14:30",
    action: "CSV Upload",
    user: "admin@hospital.org",
    status: "success",
    details: "NAMASTE_v1.2.csv - 150 terms processed"
  },
  {
    id: 2,
    timestamp: "2024-01-15 14:25",
    action: "ICD-11 Sync",
    user: "system",
    status: "success", 
    details: "WHO API sync completed - 850 mappings updated"
  },
  {
    id: 3,
    timestamp: "2024-01-15 09:15",
    action: "User Login",
    user: "dr.sharma@hospital.org",
    status: "success",
    details: "OAuth authentication via ABHA"
  }
];

export default function Admin() {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleFileUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleIcdSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
    }, 3000);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-clinical-xl text-foreground mb-2">
          System Administration
        </h1>
        <p className="text-muted-foreground">
          Manage NAMASTE terminologies, ICD-11 synchronization, and system configuration
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="card-clinical">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Upload className="h-8 w-8 text-primary" />
              <div>
                <h3 className="font-semibold text-foreground">Upload CSV</h3>
                <p className="text-clinical-sm text-muted-foreground">Import NAMASTE terms</p>
              </div>
            </div>
            {isUploading ? (
              <div className="space-y-2">
                <Progress value={uploadProgress} className="h-2" />
                <p className="text-clinical-sm text-muted-foreground">
                  Uploading... {uploadProgress}%
                </p>
              </div>
            ) : (
              <Button onClick={handleFileUpload} className="w-full">
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Select CSV File
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className="card-clinical">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <RefreshCw className="h-8 w-8 text-accent" />
              <div>
                <h3 className="font-semibold text-foreground">ICD-11 Sync</h3>
                <p className="text-clinical-sm text-muted-foreground">WHO API integration</p>
              </div>
            </div>
            <Button 
              onClick={handleIcdSync} 
              disabled={isSyncing}
              variant="outline" 
              className="w-full"
            >
              {isSyncing ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Syncing...
                </>
              ) : (
                <>
                  <Database className="h-4 w-4 mr-2" />
                  Sync Now
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="card-clinical">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Download className="h-8 w-8 text-success" />
              <div>
                <h3 className="font-semibold text-foreground">Export Data</h3>
                <p className="text-clinical-sm text-muted-foreground">Download mappings</p>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Export All
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card className="card-clinical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5 text-primary" />
            <span>System Status</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="font-medium">FHIR Server</p>
                <p className="text-clinical-sm text-muted-foreground">Online</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="font-medium">WHO API</p>
                <p className="text-clinical-sm text-muted-foreground">Connected</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <div>
                <p className="font-medium">OAuth Service</p>
                <p className="text-clinical-sm text-muted-foreground">Maintenance</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="font-medium">Database</p>
                <p className="text-clinical-sm text-muted-foreground">Optimal</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for detailed management */}
      <Tabs defaultValue="versions" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="versions">Version History</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="versions">
          <Card className="card-clinical">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <History className="h-5 w-5 text-primary" />
                <span>Version History</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Version</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Changes</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockVersions.map((version) => (
                    <TableRow key={version.id}>
                      <TableCell className="font-medium">{version.version}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{version.type}</Badge>
                      </TableCell>
                      <TableCell>{version.date}</TableCell>
                      <TableCell>{version.changes} terms</TableCell>
                      <TableCell>
                        <Badge variant={version.status === "active" ? "default" : "secondary"}>
                          {version.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-clinical-sm text-muted-foreground">
                        {version.description}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit">
          <Card className="card-clinical">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <History className="h-5 w-5 text-primary" />
                <span>Audit Logs</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="text-clinical-sm">{log.timestamp}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{log.action}</Badge>
                      </TableCell>
                      <TableCell className="text-clinical-sm text-muted-foreground">
                        {log.user}
                      </TableCell>
                      <TableCell>
                        <Badge variant={log.status === "success" ? "default" : "destructive"}>
                          {log.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-clinical-sm text-muted-foreground">
                        {log.details}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}