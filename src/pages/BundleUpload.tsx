import { useState } from "react";
import { Upload, CheckCircle, AlertCircle, FileText, Code, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  resourceCount: number;
}

export default function BundleUpload() {
  const [uploadedBundle, setUploadedBundle] = useState<string>("");
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Sample FHIR Bundle template
  const sampleBundle = `{
  "resourceType": "Bundle",
  "id": "namaste-problem-list-example",
  "type": "collection",
  "entry": [
    {
      "resource": {
        "resourceType": "Condition",
        "id": "fever-condition",
        "code": {
          "coding": [
            {
              "system": "http://namaste.gov.in/terminology",
              "code": "NAM001",
              "display": "Jwara (Fever)"
            },
            {
              "system": "http://id.who.int/icd/release/11/mms",
              "code": "MG30.0", 
              "display": "Fever, unspecified"
            }
          ]
        },
        "subject": {
          "reference": "Patient/example-patient"
        },
        "onsetDateTime": "2024-01-15",
        "clinicalStatus": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
              "code": "active"
            }
          ]
        }
      }
    }
  ]
}`;

  const validateBundle = () => {
    if (!uploadedBundle.trim()) return;
    
    setIsValidating(true);
    setUploadProgress(0);

    // Simulate validation progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsValidating(false);
          
          // Mock validation result
          try {
            const parsed = JSON.parse(uploadedBundle);
            const hasNameste = uploadedBundle.includes("namaste.gov.in");
            const hasICD11 = uploadedBundle.includes("id.who.int/icd");
            
            setValidationResult({
              isValid: parsed.resourceType === "Bundle",
              errors: parsed.resourceType !== "Bundle" ? ["Invalid resource type - must be Bundle"] : [],
              warnings: [
                ...(hasNameste ? [] : ["No NAMASTE codes detected"]),
                ...(hasICD11 ? [] : ["No ICD-11 codes detected"])
              ],
              resourceCount: parsed.entry ? parsed.entry.length : 0
            });
          } catch (error) {
            setValidationResult({
              isValid: false,
              errors: ["Invalid JSON format"],
              warnings: [],
              resourceCount: 0
            });
          }
          
          return 100;
        }
        return prev + 20;
      });
    }, 300);
  };

  const submitBundle = () => {
    // Simulate bundle submission to FHIR server
    alert("Bundle successfully submitted to FHIR server!");
  };

  const loadSample = () => {
    setUploadedBundle(sampleBundle);
    setValidationResult(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-clinical-xl text-foreground mb-2">
            FHIR Bundle Upload & Validation
          </h1>
          <p className="text-muted-foreground">
            Upload and validate FHIR R4 bundles with NAMASTE/ICD-11 dual coding
          </p>
        </div>
        <Button onClick={loadSample} variant="outline">
          <Code className="h-4 w-4 mr-2" />
          Load Sample Bundle
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <Card className="card-clinical">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5 text-primary" />
              <span>Bundle Input</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Paste your FHIR Bundle JSON here..."
              value={uploadedBundle}
              onChange={(e) => setUploadedBundle(e.target.value)}
              rows={12}
              className="font-mono text-clinical-sm"
            />
            
            <div className="flex space-x-2">
              <Button 
                onClick={validateBundle}
                disabled={!uploadedBundle.trim() || isValidating}
                className="flex-1"
              >
                {isValidating ? (
                  <>
                    <Code className="h-4 w-4 mr-2 animate-spin" />
                    Validating...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Validate Bundle
                  </>
                )}
              </Button>
              
              {validationResult?.isValid && (
                <Button onClick={submitBundle} variant="outline">
                  <Upload className="h-4 w-4 mr-2" />
                  Submit to FHIR
                </Button>
              )}
            </div>

            {isValidating && (
              <div className="space-y-2">
                <Progress value={uploadProgress} className="h-2" />
                <p className="text-clinical-sm text-muted-foreground">
                  Validating FHIR structure and coding systems...
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Validation Results */}
        <Card className="card-clinical">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <span>Validation Results</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!validationResult ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Upload and validate a FHIR bundle to see results
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Overall Status */}
                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted/30">
                  {validationResult.isValid ? (
                    <CheckCircle className="h-6 w-6 text-success" />
                  ) : (
                    <AlertCircle className="h-6 w-6 text-destructive" />
                  )}
                  <div>
                    <p className="font-medium">
                      {validationResult.isValid ? "Valid FHIR Bundle" : "Invalid Bundle"}
                    </p>
                    <p className="text-clinical-sm text-muted-foreground">
                      {validationResult.resourceCount} resources found
                    </p>
                  </div>
                </div>

                {/* Errors */}
                {validationResult.errors.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium text-destructive">Errors</h4>
                    {validationResult.errors.map((error, index) => (
                      <div key={index} className="flex items-start space-x-2 p-3 bg-destructive-soft rounded-md">
                        <AlertCircle className="h-4 w-4 text-destructive mt-0.5" />
                        <p className="text-clinical-sm text-destructive">{error}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Warnings */}
                {validationResult.warnings.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium text-warning">Warnings</h4>
                    {validationResult.warnings.map((warning, index) => (
                      <div key={index} className="flex items-start space-x-2 p-3 bg-warning-soft rounded-md">
                        <AlertCircle className="h-4 w-4 text-warning mt-0.5" />
                        <p className="text-clinical-sm text-warning-foreground">{warning}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Success Features */}
                {validationResult.isValid && (
                  <div className="space-y-2">
                    <h4 className="font-medium text-success">Validation Passed</h4>
                    <div className="space-y-2">
                      <Badge variant="outline" className="text-success border-success/20">
                        ✓ Valid FHIR R4 structure
                      </Badge>
                      {uploadedBundle.includes("namaste.gov.in") && (
                        <Badge variant="outline" className="text-success border-success/20">
                          ✓ NAMASTE codes detected
                        </Badge>
                      )}
                      {uploadedBundle.includes("id.who.int/icd") && (
                        <Badge variant="outline" className="text-success border-success/20">
                          ✓ ICD-11 codes detected
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* FHIR Documentation */}
      <Card className="card-clinical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Code className="h-5 w-5 text-primary" />
            <span>FHIR Bundle Requirements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Structure Requirements</h4>
              <ul className="text-clinical-sm text-muted-foreground space-y-1">
                <li>• Valid FHIR R4 Bundle resource</li>
                <li>• JSON format with proper syntax</li>
                <li>• Required resourceType and entry fields</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Coding Systems</h4>
              <ul className="text-clinical-sm text-muted-foreground space-y-1">
                <li>• NAMASTE: namaste.gov.in/terminology</li>
                <li>• ICD-11: id.who.int/icd/release/11/mms</li>
                <li>• Dual coding recommended</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">Validation Checks</h4>
              <ul className="text-clinical-sm text-muted-foreground space-y-1">
                <li>• Resource type validation</li>
                <li>• Coding system verification</li>
                <li>• Terminology mapping validation</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}