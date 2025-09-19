import { useState } from "react";
import { Search, ArrowRight, Code, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Sample terminology data
const mockResults = [
  {
    id: 1,
    namaste: {
      code: "NAM001",
      display: "Jwara (Fever)",
      system: "NAMASTE"
    },
    icd11: {
      code: "MG30.0",
      display: "Fever, unspecified",
      system: "ICD-11"
    },
    confidence: 0.95,
    status: "verified"
  },
  {
    id: 2,
    namaste: {
      code: "NAM002", 
      display: "Kasa (Cough)",
      system: "NAMASTE"
    },
    icd11: {
      code: "MD12.0",
      display: "Cough",
      system: "ICD-11"
    },
    confidence: 0.88,
    status: "pending"
  }
];

export default function SearchMap() {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState(mockResults);

  const handleSearch = () => {
    // Mock search functionality
    if (searchTerm.toLowerCase().includes("fever") || searchTerm.toLowerCase().includes("jwara")) {
      setResults([mockResults[0]]);
    } else if (searchTerm.toLowerCase().includes("cough") || searchTerm.toLowerCase().includes("kasa")) {
      setResults([mockResults[1]]);
    } else {
      setResults(mockResults);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-clinical-xl text-foreground mb-2">
          Terminology Search & Mapping
        </h1>
        <p className="text-muted-foreground">
          Search NAMASTE terminologies and view their ICD-11 mappings with confidence scores
        </p>
      </div>

      {/* Search Section */}
      <Card className="card-clinical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Search className="h-5 w-5 text-primary" />
            <span>Search Medical Terms</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-3">
            <Input
              placeholder="Search NAMASTE or ICD-11 terms... (try 'fever' or 'cough')"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1"
            />
            <Button onClick={handleSearch} className="bg-primary hover:bg-primary/90">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      <div className="space-y-4">
        <h2 className="text-clinical-lg text-foreground">
          Search Results ({results.length})
        </h2>
        
        {results.map((result) => (
          <Card key={result.id} className="card-clinical hover:card-elevated transition-all duration-200">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                {/* NAMASTE Term */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Code className="h-4 w-4 text-accent" />
                    <Badge variant="outline" className="text-xs">
                      NAMASTE
                    </Badge>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{result.namaste.display}</p>
                    <p className="text-clinical-sm text-muted-foreground">{result.namaste.code}</p>
                  </div>
                </div>

                {/* Mapping Arrow */}
                <div className="flex justify-center">
                  <div className="flex items-center space-x-2">
                    <ArrowRight className="h-5 w-5 text-primary" />
                    <Badge 
                      variant={result.confidence > 0.9 ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {Math.round(result.confidence * 100)}% match
                    </Badge>
                  </div>
                </div>

                {/* ICD-11 Term */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-4 w-4 text-primary" />
                    <Badge variant="outline" className="text-xs">
                      ICD-11
                    </Badge>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{result.icd11.display}</p>
                    <p className="text-clinical-sm text-muted-foreground">{result.icd11.code}</p>
                  </div>
                </div>
              </div>

              {/* Status and Actions */}
              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <Badge 
                  variant={result.status === "verified" ? "default" : "secondary"}
                  className="capitalize"
                >
                  {result.status}
                </Badge>
                <Button variant="outline" size="sm">
                  Add to Problem List
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {results.length === 0 && (
          <Card className="card-clinical">
            <CardContent className="p-8 text-center">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No results found. Try searching for medical terms like 'fever' or 'cough'.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}