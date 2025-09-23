import { 
  BarChart3, 
  BarChart4, 
  BookX, 
  BrainCircuit, 
  Cog, 
  FileText,
  NotebookText, 
  ScanEye, 
  ScatterChart, 
  Shuffle, 
  Sigma, 
  Upload 
} from "lucide-react";

export const navbarLinks = [
  {
    title: "Data Upload",
    links: [
      { label: "Upload", icon: Upload, path: "/dashboard/upload" },
      { label: "Preview", icon: ScanEye, path: "/dashboard/preview" },
      { label: "Summary", icon: NotebookText, path: "/dashboard/summary" },
    ],
  },
  {
    title: "Data Cleaning",
    links: [
      { label: "Missing", icon: BookX, path: "/dashboard/missing" },
      { label: "Outliers", icon: ScatterChart, path: "/dashboard/outliers" },
      { label: "Encoding", icon: Shuffle, path: "/dashboard/encoding" },
    ],
  },
  {
    title: "Data Analysis",
    links: [
      { label: "Visualization", icon: BarChart3, path: "/dashboard/visualization" },
      { label: "Stats", icon: Sigma, path: "/dashboard/stats" },
      { label: "Reports", icon: FileText, path: "/dashboard/reports" },
    ]
  },
  {
    title: "Machine Learning",
    links: [
      { label: "Models", icon: BrainCircuit, path: "/dashboard/models" },
      { label: "Training", icon: Cog, path: "/dashboard/training" },
      { label: "Results", icon: BarChart4, path: "/dashboard/results" },
    ]
  },
];
