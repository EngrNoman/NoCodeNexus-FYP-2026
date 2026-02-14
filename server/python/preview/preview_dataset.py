import sys
import pandas as pd
import numpy as np
import json
import os

def preview_dataset(file_path, n_rows=None):
    """
    Reads a CSV, TSV, or Excel file and returns a JSON string for frontend preview.
    Preserves original data format (no type conversion, no date formatting).
    Only NaN/Inf replaced for JSON safety.
    n_rows: optional number of rows to preview
    """
    try:
        # 1️⃣ File extension
        file_extension = os.path.splitext(file_path)[1].lower()

        # Excel engine check
        if file_extension in ['.xlsx', '.xls']:
            try:
                if file_extension == '.xlsx':
                    import openpyxl
                else:
                    import xlrd
            except ImportError as e:
                return json.dumps({
                    "error": f"Missing required library for Excel files: {e}. Install using 'pip install {e.name}'."
                })

        # 2️⃣ Load file as-is, read all as string to avoid type coercion
        if file_extension == '.csv':
            df = pd.read_csv(file_path, encoding='utf-8', dtype=str)
        elif file_extension == '.tsv':
            df = pd.read_csv(file_path, sep='\t', encoding='utf-8', dtype=str)
        elif file_extension in ['.xlsx', '.xls']:
            df = pd.read_excel(file_path, engine=None, dtype=str)
        else:
            return json.dumps({"error": f"Unsupported file type: {file_extension}"})

        # 3️⃣ Optional: limit rows for performance
        if n_rows:
            df = df.head(n_rows).copy()
        else:
            df = df.copy()

        # 4️⃣ Replace NaN / Inf / -Inf with None for JSON
        df = df.replace([np.nan, np.inf, -np.inf], None)

        # 5️⃣ Convert all values to string / None for JSON safety
        df = df.applymap(lambda x: str(x) if x is not None else None)

        # 6️⃣ Convert to JSON
        preview_dict = df.to_dict(orient="records")
        return json.dumps(preview_dict)

    except FileNotFoundError:
        return json.dumps({"error": f"File not found at path '{file_path}'"})
    except Exception as e:
        return json.dumps({"error": str(e)})

# CLI / Node.js support
if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No file path provided"}))
    else:
        file_path = sys.argv[1]
        n_rows = int(sys.argv[2]) if len(sys.argv) > 2 else None
        json_output = preview_dataset(file_path, n_rows)
        print(json_output)
