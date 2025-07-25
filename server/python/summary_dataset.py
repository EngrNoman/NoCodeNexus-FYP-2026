import sys
import pandas as pd
import json

def generate_summary(file_path):
    try:
        df = pd.read_csv(file_path)

        summary = {
            "total_rows": len(df),
            "total_columns": len(df.columns),
            "columns": [],
        }

        for col in df.columns:
            col_data = {
                "column_name": col,
                "data_type": str(df[col].dtype),
                "missing_values": int(df[col].isnull().sum()),
                "unique_values": int(df[col].nunique()),
                "sample_values": df[col].dropna().unique().tolist()[:5]
            }
            summary["columns"].append(col_data)

        return {"success": True, "summary": summary}

    except Exception as e:
        return {"success": False, "message": str(e)}

if __name__ == "__main__":
    file_path = sys.argv[1]
    result = generate_summary(file_path)
    print(json.dumps(result))
