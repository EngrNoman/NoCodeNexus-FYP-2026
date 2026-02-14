import sys
import json
import pandas as pd
import os

# -------------------------
# FORMAT MAPPING
# -------------------------
FORMAT_MAP = {
    "YYYY-MM-DD": "%Y-%m-%d",
    "DD-MM-YYYY": "%d-%m-%Y",
    "MM-DD-YYYY": "%m-%d-%Y",
    "DD/MM/YYYY": "%d/%m/%Y",
    "MM/DD/YYYY": "%m/%d/%Y",
    "YYYY/MM/DD": "%Y/%m/%d",
    "Month DD, YYYY": "%B %d, %Y"
}

# -------------------------
# DATE FORMATTING
# -------------------------
def handle_date_formatting(df, col, sub_operation, params):
    # print(f"Handling date formatting for column: {col}, sub_operation: {sub_operation}")
    if sub_operation == "select_format":
        user_format = params.get("selected_format")
        python_format = FORMAT_MAP.get(user_format)
        # print(f"User selected format: {user_format}, Python format: {python_format}")

        if python_format is None:
            return None, f"Invalid format: {user_format}"

        # 1️⃣ Flexible parsing first
        df[col] = pd.to_datetime(df[col], errors="coerce")

        # 2️⃣ Then apply user-selected format
        if python_format:
            df[col] = df[col].dt.strftime(python_format)

    elif sub_operation == "auto_detect":
        df[col] = pd.to_datetime(df[col], infer_datetime_format=True, errors="coerce")

    elif sub_operation == "convert_to_standard":
        keep_original = params.get("keep_original", False)
        df[col] = pd.to_datetime(df[col], errors="coerce")
        if keep_original:
            df[col + "_original"] = df[col].astype(str)
        df[col] = df[col].dt.strftime("%Y-%m-%d")

    return df, None

# -------------------------
# MISSING DATE HANDLING
# -------------------------
def handle_missing(df, col, sub_operation, params):
    df[col] = pd.to_datetime(df[col], errors="coerce")

    if sub_operation == "forward_fill":
        df[col] = df[col].fillna(method="ffill")
    elif sub_operation == "backward_fill":
        df[col] = df[col].fillna(method="bfill")
    elif sub_operation == "fill_median":
        df[col] = df[col].fillna(df[col].median())
    elif sub_operation == "fill_mean":
        df[col] = df[col].fillna(df[col].mean())
    elif sub_operation == "fill_mode":
        df[col] = df[col].fillna(df[col].mode()[0])
    elif sub_operation == "fill_custom":
        custom = pd.to_datetime(params.get("custom_date"), errors="coerce")
        df[col] = df[col].fillna(custom)
    elif sub_operation == "add_missing_flag":
        df["is_date_missing"] = df[col].isna().astype(int)
    elif sub_operation == "drop_missing":
        df = df[df[col].notna()]

    return df, None

# -------------------------
# INVALID DATE FIXING
# -------------------------
def handle_invalid(df, col, sub_operation, params):
    df[col] = pd.to_datetime(df[col], errors="coerce")

    if sub_operation == "replace_nat":
        pass  # already NaT
    elif sub_operation == "replace_median":
        df[col] = df[col].fillna(df[col].median())
    elif sub_operation == "replace_custom":
        custom = pd.to_datetime(params.get("custom_date"), errors="coerce")
        df[col] = df[col].fillna(custom)
    elif sub_operation == "replace_previous":
        df[col] = df[col].fillna(method="ffill")
    elif sub_operation == "drop_invalid":
        df = df[df[col].notna()]

    return df, None

# -------------------------
# MAIN EXECUTION
# -------------------------
def main():
    try:
        args = json.loads(sys.argv[1])

        csv_path = args["csv_path"]
        col = args["column_name"]
        operation = args["operation"]
        sub = args.get("sub_operation")
        params = args.get("params", {})

        if not os.path.exists(csv_path):
            print(json.dumps({"success": False, "message": f"File not found: {csv_path}"}))
            return

        # -------------------------
        # Read CSV or XLSX dynamically
        # -------------------------
        if csv_path.endswith(".csv"):
            df = pd.read_csv(csv_path)
        elif csv_path.endswith(".xlsx"):
            df = pd.read_excel(csv_path)
        else:
            print(json.dumps({"success": False, "message": "Unsupported file type"}))
            return

        # Strip column names (remove extra spaces)
        df.columns = df.columns.str.strip()

        # Check if column exists
        if col not in df.columns:
            print(json.dumps({"success": False, "message": f"Column '{col}' not found. Available columns: {df.columns.tolist()}"}))
            return

        # -------------------------
        # Dispatcher
        # -------------------------
        if operation == "date_formatting":
            df, err = handle_date_formatting(df, col, sub, params)
        elif operation == "missing_handling":
            df, err = handle_missing(df, col, sub, params)
        elif operation == "invalid_handling":
            df, err = handle_invalid(df, col, sub, params)
        else:
            print(json.dumps({"success": False, "message": "Invalid operation"}))
            return

        if err:
            print(json.dumps({"success": False, "message": err}))
            return

        # Save back to same file
        if csv_path.endswith(".xlsx"):
            df.to_excel(csv_path, index=False)
        else:
            df.to_csv(csv_path, index=False)

        print(json.dumps({
            "success": True,
            "message": "Operation applied successfully",
            "sub_operation": sub
        }))

    except Exception as e:
        print(json.dumps({"success": False, "message": str(e)}))

if __name__ == "__main__":
    main()
