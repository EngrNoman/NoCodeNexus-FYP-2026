import { 
  Upload, 
  ScanEye, 
  NotebookText, 
  BookX, 
  BarChart3, 
  BrainCircuit, 
  BarChart4 
} from "lucide-react";

export const navbarLinks = [
  { label: "Upload", icon: Upload, path: "/dashboard/upload" },
  { label: "Preview", icon: ScanEye, path: "/dashboard/preview" },
  { label: "Summary", icon: NotebookText, path: "/dashboard/summary" },
  { label: "Cleaning", icon: BookX, path: "/dashboard/cleaning" },
  { label: "Analysis", icon: BarChart3, path: "/dashboard/analysis" },
  { label: "Models", icon: BrainCircuit, path: "/dashboard/models" },
  { label: "Results", icon: BarChart4, path: "/dashboard/results" },
];
