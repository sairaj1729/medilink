import { useState } from "react";
import { MapPin, Filter, Download, Eye, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Mock mapping data
const mockMappings = [
  {
    id: 1,
    namaste: { code: "NAM001", display: "Jwara (Fever)", version: "1.0" },
    icd11: { code: "MG30.0", display: "Fever, unspecified", version: "2023" },
    confidence: 0.95,
    status: "verified",
    lastUpdated: "2024-01-15",
    reviewer: "Dr. Kumar",
    notes: "High confidence mapping - exact semantic match"
  },
  {
    id: 2,
    namaste: { code: "NAM002", display: "Kasa (Cough)", version: "1.0" },
    icd11: { code: "MD12.0", display: "Cough", version: "2023" },
    confidence: 0.88,
    status: "pending",
    lastUpdated: "2024-01-14",
    reviewer: null,
    notes: "Requires clinical review for context"
  },
  {
    id: 3,
    namaste: { code: "NAM003", display: "Shwasa Kastha (Dyspnea)", version: "1.0" },
    icd11: { code: "MD23.0", display: "Dyspnoea", version: "2023" },
    confidence: 0.92,
    status: "verified",
    lastUpdated: "2024-01-13",
    reviewer: "Dr. Sharma",
    notes: "Validated by pulmonologist"
  }
];

export default function MappingView() {
  const [mappings] = useState(mockMappings);
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredMappings = mappings.filter(mapping => 
    statusFilter === "all" || mapping.status === statusFilter
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "pending":
        return <Clock className="h-4 w-4 text-warning" />;
      case "rejected":
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 0.9) return "default";
    if (confidence >= 0.7) return "secondary";
    return "outline";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-clinical-xl text-foreground mb-2">
            Mapping Overview
          </h1>
          <p className="text-muted-foreground">
            Review and manage NAMASTE to ICD-11 terminology mappings
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Mappings
          </Button>
          <Button>
            <Eye className="h-4 w-4 mr-2" />
            View Analytics
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-clinical">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="text-2xl font-semibold text-foreground">{mappings.length}</p>
                <p className="text-clinical-sm text-muted-foreground">Total Mappings</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-clinical">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {mappings.filter(m => m.status === "verified").length}
                </p>
                <p className="text-clinical-sm text-muted-foreground">Verified</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-clinical">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-warning" />
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {mappings.filter(m => m.status === "pending").length}
                </p>
                <p className="text-clinical-sm text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-clinical">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="h-5 w-5 rounded bg-gradient-primary" />
              <div>
                <p className="text-2xl font-semibold text-foreground">
                  {Math.round(mappings.reduce((acc, m) => acc + m.confidence, 0) / mappings.length * 100)}%
                </p>
                <p className="text-clinical-sm text-muted-foreground">Avg Confidence</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Table */}
      <Card className="card-clinical">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-primary" />
              <span>Mapping Details</span>
            </CardTitle>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>NAMASTE Term</TableHead>
                <TableHead>ICD-11 Mapping</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead>Reviewer</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMappings.map((mapping) => (
                <TableRow key={mapping.id} className="hover:bg-muted/30">
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{mapping.namaste.display}</p>
                      <p className="text-clinical-sm text-muted-foreground">{mapping.namaste.code}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{mapping.icd11.display}</p>
                      <p className="text-clinical-sm text-muted-foreground">{mapping.icd11.code}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getConfidenceBadge(mapping.confidence)}>
                      {Math.round(mapping.confidence * 100)}%
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(mapping.status)}
                      <Badge 
                        variant={mapping.status === "verified" ? "default" : "secondary"}
                        className="capitalize"
                      >
                        {mapping.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-clinical-sm text-muted-foreground">
                    {mapping.lastUpdated}
                  </TableCell>
                  <TableCell className="text-clinical-sm text-muted-foreground">
                    {mapping.reviewer || "Unassigned"}
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      Review
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}