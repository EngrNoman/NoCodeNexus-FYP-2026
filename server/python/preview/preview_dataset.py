import sys
import pandas as pd
import numpy as np
import json
import os

# Fixed preview row limit
PREVIEW_ROWS = 50

def preview_dataset(file_path):
    """
    Reads only first 50 rows for fast frontend preview.
    Supports CSV, TSV, XLSX, XLS.
    """

    try:
        # File extension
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
                    "error": f"Missing required library for Excel files: {e}"
                })

        # ==========================================
        # LOAD ONLY 50 ROWS (FAST)
        # ==========================================

        if file_extension == '.csv':

            df = pd.read_csv(
                file_path,
                encoding='utf-8',
                dtype=str,
                nrows=PREVIEW_ROWS
            )

        elif file_extension == '.tsv':

            df = pd.read_csv(
                file_path,
                sep='\t',
                encoding='utf-8',
                dtype=str,
                nrows=PREVIEW_ROWS
            )

        elif file_extension in ['.xlsx', '.xls']:

            df = pd.read_excel(
                file_path,
                dtype=str,
                nrows=PREVIEW_ROWS
            )

        else:
            return json.dumps({
                "error": f"Unsupported file type: {file_extension}"
            })

        # ==========================================
        # JSON SAFE CLEANING
        # ==========================================

        # Replace Inf values
        df = df.replace([np.inf, -np.inf], None)

        # Replace NaN with None
        df = df.where(pd.notnull(df), None)

        # ==========================================
        # CONVERT TO JSON
        # ==========================================

        preview_dict = df.to_dict(orient="records")

        return json.dumps(preview_dict, allow_nan=False)

    except FileNotFoundError:

        return json.dumps({
            "error": f"File not found at path '{file_path}'"
        })

    except Exception as e:

        return json.dumps({
            "error": str(e)
        })

# ==========================================
# CLI / NODE.JS SUPPORT
# ==========================================

if __name__ == "__main__":

    if len(sys.argv) < 2:

        print(json.dumps({
            "error": "No file path provided"
        }))

    else:

        file_path = sys.argv[1]

        json_output = preview_dataset(file_path)

        print(json_output)