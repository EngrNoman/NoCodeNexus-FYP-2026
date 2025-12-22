import { 
  Upload, 
  Eye,          // for Preview
  FileText,     // for Summary
  Trash2,       // for Cleaning
  Settings,     // for Feature Engineering
  Cpu,          // for PCA
  Activity,     // for ML Models
  CheckCircle   // for Results
} from "lucide-react";

export const navbarLinks = [
  { label: "Upload", icon: Upload, path: "/dashboard/upload" },
  { label: "Preview", icon: Eye, path: "/dashboard/preview" },
  { label: "Summary", icon: FileText, path: "/dashboard/summary" },
  { label: "Cleaning", icon: Trash2, path: "/dashboard/cleaning" },
  { label: "Feature Engineering", icon: Settings, path: "/dashboard/feature-engineering" },
  { label: "PCA", icon: Cpu, path: "/dashboard/pca" },
  // { label: "ML Models", icon: Activity, path: "/dashboard/Ml-models" },
  { label: "Results", icon: CheckCircle, path: "/dashboard/results" },
];