import sys
import json
import pandas as pd
import numpy as np
import os


# -----------------------
# LOAD FILE
# -----------------------
def load_file(file_path):
    ext = file_path.split(".")[-1].lower()
    try:
        if ext == "csv":
            return pd.read_csv(file_path)
        elif ext in ["xlsx", "xls"]:
            return pd.read_excel(file_path)
        else:
            return None
    except Exception as e:
        return str(e)


# -----------------------
# MAIN
# -----------------------
def main():

    # 1️⃣ JSON INPUT CHECK
    if len(sys.argv) < 2:
        print(json.dumps({"success": False, "message": "No arguments received"}))
        sys.exit(0)

    try:
        args = json.loads(sys.argv[1])
    except:
        print(json.dumps({"success": False, "message": "Invalid JSON input"}))
        sys.exit(0)

    file_path = args.get("file_path")

    if not file_path:
        print(json.dumps({"success": False, "message": "file_path is required"}))
        sys.exit(0)

    if not os.path.exists(file_path):
        print(json.dumps({"success": False, "message": f"File not found: {file_path}"}))
        sys.exit(0)

    # 2️⃣ LOAD DATA
    df = load_file(file_path)

    if df is None:
        print(json.dumps({
            "success": False,
            "message": "Unsupported file type. Only CSV and Excel supported."
        }))
        sys.exit(0)

    if isinstance(df, str):
        print(json.dumps({
            "success": False,
            "message": f"File load error: {df}"
        }))
        sys.exit(0)

    # -----------------------
    # DATASET OVERVIEW
    # -----------------------
    total_rows = df.shape[0]
    total_columns = df.shape[1]
    file_size_mb = round(os.path.getsize(file_path) / (1024 * 1024), 2)
    file_type = file_path.split(".")[-1].lower()

    dataset_overview = {
        "total_rows": total_rows,
        "total_columns": total_columns,
        "file_size_mb": file_size_mb,
        "file_type": file_type
    }

    # -----------------------
    # DATA QUALITY
    # -----------------------
    total_cells = total_rows * total_columns if total_rows and total_columns else 1

    total_missing = int(df.isnull().sum().sum())
    missing_percentage = round((total_missing / total_cells) * 100, 2)

    duplicate_count = int(df.duplicated().sum())
    duplicate_percentage = round((duplicate_count / total_rows) * 100, 2) if total_rows else 0

    data_quality = {
        "missing": {
            "count": total_missing,
            "percentage": missing_percentage
        },
        "duplicates": {
            "count": duplicate_count,
            "percentage": duplicate_percentage
        }
    }

    # -----------------------
    # STATISTICAL SNAPSHOT
    # -----------------------
    statistical_snapshot = []
    numeric_cols = df.select_dtypes(include=np.number).columns

    for col in numeric_cols:
        statistical_snapshot.append({
            "column": col,
            "mean": round(float(df[col].mean()), 2),
            "min": round(float(df[col].min()), 2),
            "max": round(float(df[col].max()), 2),
            "std": round(float(df[col].std()), 2)
        })

    # -----------------------
    # DATA HEALTH SCORE
    # -----------------------
    score = 100
    score -= missing_percentage * 0.5
    score -= duplicate_percentage * 0.7

    score = max(0, min(100, round(score, 2)))

    if score >= 80:
        status = "Healthy"
    elif score >= 50:
        status = "Moderate Cleaning Required"
    else:
        status = "Poor Quality"

    health_score = {
        "score": score,
        "status": status
    }

    # -----------------------
    # FINAL OUTPUT
    # -----------------------
    print(json.dumps({
        "success": True,
        "dataset_overview": dataset_overview,
        "data_quality": data_quality,
        "statistical_snapshot": statistical_snapshot,
        "health_score": health_score
    }))


if __name__ == "__main__":
    main()