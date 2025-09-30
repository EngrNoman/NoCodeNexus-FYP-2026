import sys
import os
import json
import pandas as pd
import numpy as np

def generate_summary(file_path):
    try:
        # ✅ dataset load (multi-format support)
        ext = os.path.splitext(file_path)[1].lower()

        if ext == ".csv":
            df = pd.read_csv(file_path)
        elif ext == ".tsv":
            df = pd.read_csv(file_path, sep="\t")
        elif ext in [".xlsx", ".xls"]:
            df = pd.read_excel(file_path)
        else:
            return {"error": f"Unsupported file format: {ext}"}

        # ✅ basic info
        basic_info = {
            "file_name": os.path.basename(file_path),
            "file_size": f"{os.path.getsize(file_path) / (1024*1024):.2f} MB",
            "rows": int(df.shape[0]),
            "columns": int(df.shape[1])
        }

        # ✅ column overview
        column_overview = []
        for col in df.columns:
            column_overview.append({
                "name": str(col),
                "dtype": str(df[col].dtype),
                "missing_percent": float(df[col].isna().mean() * 100),
                "unique_count": int(df[col].nunique())
            })

        # ✅ dataset stats (numerical only)
        numerical_stats = {}
        numeric_cols = df.select_dtypes(include=[np.number]).columns

        for col in numeric_cols:
            numerical_stats[str(col)] = {
                "mean": float(df[col].mean(skipna=True)),
                "median": float(df[col].median(skipna=True)),
                "min": float(df[col].min(skipna=True)),
                "max": float(df[col].max(skipna=True)),
                "std": float(df[col].std(skipna=True))
            }

        dataset_stats = {"numerical": numerical_stats}

        # ✅ data quality
        data_quality = {
            "missing_overall": float(df.isna().mean().mean() * 100),
            "duplicate_rows": int(df.duplicated().sum())
        }

        # ✅ quick visualization data
        quick_visualization = {
            "missing_values": {
                str(col): float(df[col].isna().mean() * 100) for col in df.columns
            },
            "data_types": {str(k): int(v) for k, v in df.dtypes.value_counts().to_dict().items()}
        }

        summary = {
            "basic_info": basic_info,
            "column_overview": column_overview,
            "dataset_stats": dataset_stats,
            "data_quality": data_quality,
            "quick_visualization": quick_visualization
        }

        return summary

    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    file_path = sys.argv[1]
    summary = generate_summary(file_path)
    # 👇 ye line numpy types ko bhi convert karegi
    print(json.dumps(summary, default=str))
