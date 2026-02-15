// components/index.jsx
import { 
  Upload, 
  Eye,
  FileText,
  Trash2,
  Settings,
  Cpu,
  Activity,
  CheckCircle
} from "lucide-react";

export const navbarLinks = [
  { 
    label: "Upload", 
    icon: Upload, 
    path: "/dashboard/upload",
    requiresFileId: false 
  },
  { 
    label: "Preview", 
    icon: Eye, 
    path: "/dashboard/preview",
    requiresFileId: true 
  },
  { 
    label: "Summary", 
    icon: FileText, 
    path: "/dashboard/summary",
    requiresFileId: true 
  },
  { 
    label: "Cleaning", 
    icon: Trash2, 
    path: "/dashboard/cleaning",
    requiresFileId: true 
  },
  { 
    label: "Feature Engineering", 
    icon: Settings, 
    path: "/dashboard/feature-engineering",
    requiresFileId: true 
  },
  { 
    label: "PCA", 
    icon: Cpu, 
    path: "/dashboard/pca",
    requiresFileId: true 
  },
  { 
    label: "Results", 
    icon: CheckCircle, 
    path: "/dashboard/download",
    requiresFileId: true 
  },
];