import sys
import json
import pandas as pd
import os

def load_file(file_path):
    ext = os.path.splitext(file_path)[1].lower()
    if ext in [".csv"]:
        return pd.read_csv(file_path)
    elif ext in [".xls", ".xlsx"]:
        return pd.read_excel(file_path)
    else:
        raise ValueError(f"Unsupported file format: {ext}")

def generate_summary(df, column_name):
    summary = {}

    if column_name not in df.columns:
        return {"error": f"Column '{column_name}' not found in file."}

    col = df[column_name]

    if pd.api.types.is_numeric_dtype(col):
        summary[column_name] = {
            "type": "numerical",
            "count": int(col.count()),
            "mean": float(col.mean()),
            "std": float(col.std()),
            "min": float(col.min()),
            "25%": float(col.quantile(0.25)),
            "50%": float(col.median()),
            "75%": float(col.quantile(0.75)),
            "max": float(col.max()),
            "missing": int(col.isna().sum())
        }
    else:
        summary[column_name] = {
            "type": "categorical",
            "count": int(col.count()),
            "unique": int(col.nunique()),
            "top": str(col.mode().values[0]) if not col.mode().empty else None,
            "freq": int(col.value_counts().iloc[0]) if not col.value_counts().empty else 0,
            "missing": int(col.isna().sum())
        }

    return summary

if __name__ == "__main__":
    args = json.loads(sys.argv[1])
    file_path = args.get("file_path")
    column_name = args.get("column_name")

    try:
        df = load_file(file_path)
        result = generate_summary(df, column_name)
    except Exception as e:
        result = {"success": False, "error": str(e)}

    print(json.dumps(result))
