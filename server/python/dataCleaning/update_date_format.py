import sys
import json
import pandas as pd
import traceback
import os

# -----------------------------
# Helper Function
# -----------------------------
def is_valid_date_column(series):
    """
    Returns True only if column is:
    - datetime dtype
    - or object dtype with at least one date-like value
    Reject numeric, boolean, other types.
    """
    if pd.api.types.is_datetime64_any_dtype(series):
        return True
    if pd.api.types.is_object_dtype(series):
        sample = series.dropna().head(10)
        for val in sample:
            try:
                pd.to_datetime(val)
            except:
                return False
        return True
    return False  # numeric, bool, other types not allowed

# -----------------------------
# Main Script
# -----------------------------
try:
    # 1️⃣ Arguments
    file_path = sys.argv[1]
    columns_info = json.loads(sys.argv[2])  # [{"column": "Order_Date", "format": "DD-MM-YYYY"}, ...]

    # 2️⃣ Load dataset
    ext = os.path.splitext(file_path)[1].lower()

    if ext == ".csv":
        df = pd.read_csv(file_path)
    elif ext == ".tsv":
        df = pd.read_csv(file_path, sep="\t")
    elif ext in [".xlsx", ".xls"]:
        df = pd.read_excel(file_path)
    else:
        print(json.dumps({"error": f"Unsupported file type: {ext}"}))
        sys.exit(1)

    # 3️⃣ Supported output format mapping
    format_map = {
        "YYYY-MM-DD": "%Y-%m-%d",
        "DD-MM-YYYY": "%d-%m-%Y",
        "MM-DD-YYYY": "%m-%d-%Y",
        "DD/MM/YYYY": "%d/%m/%Y",
        "MM/DD/YYYY": "%m/%d/%Y",
        "YYYY/MM/DD": "%Y/%m/%d"
    }

    success_columns = []
    failed_columns = []

    # 4️⃣ Process each column
    for col_info in columns_info:
        column = col_info["column"]
        target_format = col_info.get("format", "YYYY-MM-DD")

        if column not in df.columns:
            failed_columns.append({column: "Column not found in dataset"})
            continue

        # 🔹 Strict type validation
        if not is_valid_date_column(df[column]):
            failed_columns.append({column: f"Cannot apply date operation on non-date column '{column}'"})
            continue

        # 🔹 Safe conversion
        try:
            df[column] = pd.to_datetime(df[column], errors="coerce", infer_datetime_format=True)
            df[column] = df[column].dt.strftime(format_map.get(target_format, "%Y-%m-%d"))
            success_columns.append({"column": column, "applied_format": target_format})
        except Exception as e:
            sample_values = df[column].head(10).tolist()
            failed_columns.append({column: f"Date conversion failed. Sample values: {sample_values}"})

    # 5️⃣ Save updated file
    try:
        if ext == ".csv":
            df.to_csv(file_path, index=False)
        elif ext == ".tsv":
            df.to_csv(file_path, index=False, sep="\t")
        elif ext in [".xlsx", ".xls"]:
            df.to_excel(file_path, index=False, engine="openpyxl")
    except Exception as e:
        print(json.dumps({"error": f"Failed to save file: {str(e)}"}))
        sys.exit(1)

    # 6️⃣ Structured JSON output
    if failed_columns:
        messages = []
        for item in failed_columns:
            for col, reason in item.items():
                messages.append(reason)
        human_message = " | ".join(messages)

        result = {
            "message": human_message,
            "data": {
                "status": "partial_failure",
                "updated_file": file_path,
                "success_columns": success_columns,
                "failed_columns": failed_columns
            }
        }
    else:
        applied_info = ", ".join([f"{col['column']} → {col['applied_format']}" for col in success_columns])
        human_message = f"Date formats updated successfully: {applied_info}" if applied_info else "Date formats updated successfully"

        result = {
            "message": human_message,
            "data": {
                "status": "updated",
                "updated_file": file_path,
                "success_columns": success_columns,
                "failed_columns": []
            }
        }

    print(json.dumps(result, indent=2))

except Exception as e:
    # Catch-all
    print(traceback.format_exc(), file=sys.stderr)
    print(json.dumps({"error": str(e)}))
    sys.exit(1)
