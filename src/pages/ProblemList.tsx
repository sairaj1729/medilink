import { useState } from "react";
import { Plus, FileText, Calendar, User, Save, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface ProblemEntry {
  id: string;
  namaste: {
    code: string;
    display: string;
  };
  icd11: {
    code: string;
    display: string;
  };
  severity: "low" | "moderate" | "high";
  status: "active" | "resolved" | "inactive";
  onsetDate?: string;
  notes?: string;
}

export default function ProblemList() {
  const [problems, setProblems] = useState<ProblemEntry[]>([
    {
      id: "1",
      namaste: { code: "NAM001", display: "Jwara (Fever)" },
      icd11: { code: "MG30.0", display: "Fever, unspecified" },
      severity: "moderate",
      status: "active",
      onsetDate: "2024-01-15",
      notes: "Patient reports fever for 3 days"
    }
  ]);

  const [newProblem, setNewProblem] = useState<Partial<ProblemEntry>>({
    severity: "moderate",
    status: "active"
  });

  const [showAddForm, setShowAddForm] = useState(false);

  const addProblem = () => {
    if (newProblem.namaste && newProblem.icd11) {
      const problem: ProblemEntry = {
        id: Date.now().toString(),
        namaste: newProblem.namaste,
        icd11: newProblem.icd11,
        severity: newProblem.severity || "moderate",
        status: newProblem.status || "active",
        onsetDate: newProblem.onsetDate,
        notes: newProblem.notes
      };
      setProblems([...problems, problem]);
      setNewProblem({ severity: "moderate", status: "active" });
      setShowAddForm(false);
    }
  };

  const removeProblem = (id: string) => {
    setProblems(problems.filter(p => p.id !== id));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "moderate": return "default";
      case "low": return "secondary";
      default: return "outline";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "default";
      case "resolved": return "secondary";
      case "inactive": return "outline";
      default: return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-clinical-xl text-foreground mb-2">
            FHIR Problem List Composer
          </h1>
          <p className="text-muted-foreground">
            Create and manage FHIR R4 compliant problem lists with dual NAMASTE/ICD-11 coding
          </p>
        </div>
        <div className="flex space-x-3">
          <Button 
            onClick={() => setShowAddForm(true)}
            disabled={showAddForm}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Problem
          </Button>
          <Button variant="outline">
            <Save className="h-4 w-4 mr-2" />
            Export FHIR Bundle
          </Button>
        </div>
      </div>

      {/* Add Problem Form */}
      {showAddForm && (
        <Card className="card-clinical border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Plus className="h-5 w-5 text-primary" />
              <span>Add New Problem</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>NAMASTE Term</Label>
                <Select onValueChange={(value) => {
                  const [code, display] = value.split('|');
                  setNewProblem({ ...newProblem, namaste: { code, display } });
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select NAMASTE term" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NAM001|Jwara (Fever)">NAM001 - Jwara (Fever)</SelectItem>
                    <SelectItem value="NAM002|Kasa (Cough)">NAM002 - Kasa (Cough)</SelectItem>
                    <SelectItem value="NAM003|Shwasa Kastha (Dyspnea)">NAM003 - Shwasa Kastha (Dyspnea)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>ICD-11 Mapping</Label>
                <Select onValueChange={(value) => {
                  const [code, display] = value.split('|');
                  setNewProblem({ ...newProblem, icd11: { code, display } });
                }}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select ICD-11 mapping" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MG30.0|Fever, unspecified">MG30.0 - Fever, unspecified</SelectItem>
                    <SelectItem value="MD12.0|Cough">MD12.0 - Cough</SelectItem>
                    <SelectItem value="MD23.0|Dyspnoea">MD23.0 - Dyspnoea</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Severity</Label>
                <Select 
                  value={newProblem.severity} 
                  onValueChange={(value: any) => setNewProblem({ ...newProblem, severity: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Status</Label>
                <Select 
                  value={newProblem.status} 
                  onValueChange={(value: any) => setNewProblem({ ...newProblem, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Onset Date</Label>
                <Input
                  type="date"
                  value={newProblem.onsetDate || ""}
                  onChange={(e) => setNewProblem({ ...newProblem, onsetDate: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Clinical Notes</Label>
              <Textarea
                placeholder="Enter clinical notes and observations..."
                value={newProblem.notes || ""}
                onChange={(e) => setNewProblem({ ...newProblem, notes: e.target.value })}
                rows={3}
              />
            </div>

            <div className="flex justify-end space-x-2">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowAddForm(false);
                  setNewProblem({ severity: "moderate", status: "active" });
                }}
              >
                Cancel
              </Button>
              <Button onClick={addProblem}>
                Add to Problem List
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Problem List */}
      <Card className="card-clinical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-primary" />
            <span>Current Problem List ({problems.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {problems.map((problem) => (
            <div key={problem.id} className="border border-border rounded-lg p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Badge variant={getSeverityColor(problem.severity)} className="capitalize">
                      {problem.severity}
                    </Badge>
                    <Badge variant={getStatusColor(problem.status)} className="capitalize">
                      {problem.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-clinical-sm text-muted-foreground mb-1">NAMASTE</p>
                      <p className="font-medium text-foreground">{problem.namaste.display}</p>
                      <p className="text-clinical-sm text-muted-foreground">{problem.namaste.code}</p>
                    </div>
                    <div>
                      <p className="text-clinical-sm text-muted-foreground mb-1">ICD-11</p>
                      <p className="font-medium text-foreground">{problem.icd11.display}</p>
                      <p className="text-clinical-sm text-muted-foreground">{problem.icd11.code}</p>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => removeProblem(problem.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {(problem.onsetDate || problem.notes) && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    {problem.onsetDate && (
                      <div className="flex items-center space-x-2 text-clinical-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Onset:</span>
                        <span>{problem.onsetDate}</span>
                      </div>
                    )}
                    {problem.notes && (
                      <div className="flex items-start space-x-2 text-clinical-sm">
                        <User className="h-4 w-4 text-muted-foreground mt-0.5" />
                        <div>
                          <span className="text-muted-foreground">Notes: </span>
                          <span>{problem.notes}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}

          {problems.length === 0 && (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No problems added yet. Click "Add Problem" to start building your problem list.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}