import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import Index from "./pages/Index";
import SearchMap from "./pages/SearchMap";
import ProblemList from "./pages/ProblemList";
import Admin from "./pages/Admin";
import BundleUpload from "./pages/BundleUpload";
import MappingView from "./pages/MappingView";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout><Index /></MainLayout>} />
          <Route path="/search" element={<MainLayout><SearchMap /></MainLayout>} />
          <Route path="/mappings" element={<MainLayout><MappingView /></MainLayout>} />
          <Route path="/problem-list" element={<MainLayout><ProblemList /></MainLayout>} />
          <Route path="/bundle-upload" element={<MainLayout><BundleUpload /></MainLayout>} />
          <Route path="/admin" element={<MainLayout><Admin /></MainLayout>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
