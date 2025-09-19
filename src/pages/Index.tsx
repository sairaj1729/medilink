import { Link } from "react-router-dom";
import { 
  Search, 
  MapPin, 
  FileText, 
  Upload, 
  Database, 
  ArrowRight,
  CheckCircle,
  Activity,
  Users,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import medicalHero from "@/assets/medical-hero.jpg";

export default function Index() {
  const features = [
    {
      title: "Search & Map Terminologies",
      description: "Find NAMASTE terms and their ICD-11 mappings with confidence scoring",
      icon: Search,
      href: "/search",
      color: "text-primary"
    },
    {
      title: "View Mapping Details", 
      description: "Browse comprehensive mapping tables with validation status",
      icon: MapPin,
      href: "/mappings",
      color: "text-accent"
    },
    {
      title: "Compose Problem Lists",
      description: "Create FHIR R4 compliant problem lists with dual coding",
      icon: FileText,
      href: "/problem-list", 
      color: "text-success"
    },
    {
      title: "Upload FHIR Bundles",
      description: "Validate and submit FHIR bundles to EMR systems",
      icon: Upload,
      href: "/bundle-upload",
      color: "text-warning"
    }
  ];

  const stats = [
    { label: "NAMASTE Terms", value: "1,250", change: "+15% this month" },
    { label: "ICD-11 Mappings", value: "1,180", change: "94% coverage" },
    { label: "Verified Mappings", value: "892", change: "76% validated" },
    { label: "Active Users", value: "24", change: "Healthcare providers" }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div 
        className="relative bg-gradient-clinical border-b border-border overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${medicalHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="relative p-8">
          <div className="max-w-4xl">
            <div className="flex items-center space-x-3 mb-4">
              <Database className="h-12 w-12 text-white" />
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">
                  NAMASTE-ICD Medical Terminology System
                </h1>
                <p className="text-xl text-white/90">
                  Professional medical terminology mapping integrating Indian standards with global ICD-11
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-6 mt-6">
              <Badge variant="outline" className="px-3 py-1 bg-white/10 border-white/20 text-white">
                <CheckCircle className="h-4 w-4 mr-2 text-success" />
                FHIR R4 Compliant
              </Badge>
              <Badge variant="outline" className="px-3 py-1 bg-white/10 border-white/20 text-white">
                <Activity className="h-4 w-4 mr-2 text-primary" />
                WHO ICD-11 Integrated
              </Badge>
              <Badge variant="outline" className="px-3 py-1 bg-white/10 border-white/20 text-white">
                <Users className="h-4 w-4 mr-2 text-accent" />
                ABHA OAuth Ready
              </Badge>
            </div>

            <div className="flex space-x-4 mt-8">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link to="/search">
                  <Search className="h-5 w-5 mr-2" />
                  Start Mapping Terms
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                <Link to="/admin">
                  <Settings className="h-5 w-5 mr-2" />
                  System Admin
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="card-clinical">
              <CardContent className="p-4">
                <div className="text-2xl font-semibold text-foreground mb-1">
                  {stat.value}
                </div>
                <div className="text-clinical-sm text-muted-foreground mb-2">
                  {stat.label}
                </div>
                <div className="text-xs text-success">
                  {stat.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Feature Grid */}
        <div>
          <h2 className="text-clinical-xl text-foreground mb-6">
            Core Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="card-clinical hover:card-elevated transition-all duration-200 cursor-pointer group">
                <Link to={feature.href}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <feature.icon className={`h-6 w-6 ${feature.color}`} />
                        <span className="text-clinical-lg">{feature.title}</span>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* Technical Specifications */}
        <Card className="card-clinical">
          <CardHeader>
            <CardTitle>Technical Architecture</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-medium text-foreground mb-3">Frontend Stack</h4>
                <ul className="text-clinical-sm text-muted-foreground space-y-1">
                  <li>• React 18 + TypeScript</li>
                  <li>• Tailwind CSS + Radix UI</li>
                  <li>• React Query for data management</li>
                  <li>• React Hook Form + Zod validation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-3">Medical Standards</h4>
                <ul className="text-clinical-sm text-muted-foreground space-y-1">
                  <li>• FHIR R4 compliance</li>
                  <li>• WHO ICD-11 integration</li>
                  <li>• NAMASTE terminology system</li>
                  <li>• HL7 SMART/ABHA OAuth</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-3">Key Features</h4>
                <ul className="text-clinical-sm text-muted-foreground space-y-1">
                  <li>• Dual coding system support</li>
                  <li>• Real-time terminology search</li>
                  <li>• FHIR bundle validation</li>
                  <li>• Comprehensive audit trails</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Get Started CTA */}
        <Card className="card-clinical bg-primary-soft border-primary/20">
          <CardContent className="p-8 text-center">
            <Database className="h-16 w-16 text-primary mx-auto mb-4" />
            <h3 className="text-clinical-lg font-semibold text-foreground mb-2">
              Enterprise-Ready Medical Terminology System
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Complete medical terminology mapping system with FHIR compliance, 
              WHO integration, and comprehensive audit capabilities for healthcare interoperability.
            </p>
            <div className="flex justify-center space-x-4">
              <Button asChild>
                <Link to="/search">
                  <Activity className="h-4 w-4 mr-2" />
                  Start Mapping
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/bundle-upload">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload FHIR Bundle
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}