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
    if sub_operation == "select_format":
        user_format = params.get("selected_format")
        python_format = FORMAT_MAP.get(user_format)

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
    """
    Strictly apply missing handling only on datetime columns.
    """
    # ✅ Strict check: must be datetime type
    if not pd.api.types.is_datetime64_any_dtype(df[col]):
        return df, f"Column '{col}' is not a date column. Only datetime columns are allowed."

    temp = pd.to_datetime(df[col], errors="coerce")
    if temp.notna().sum() == 0:
        return df, f"Column '{col}' has no valid date values"

    # Apply sub_operation
    try:
        if sub_operation == "forward_fill":
            df[col] = temp.fillna(method="ffill")
        elif sub_operation == "backward_fill":
            df[col] = temp.fillna(method="bfill")
        elif sub_operation == "fill_median":
            df[col] = temp.fillna(temp.median())
        elif sub_operation == "fill_mean":
            df[col] = temp.fillna(temp.mean())
        elif sub_operation == "fill_mode":
            mode_val = temp.mode()
            if not mode_val.empty:
                df[col] = temp.fillna(mode_val[0])
        elif sub_operation == "fill_custom":
            custom_date_str = params.get("custom_date")
            custom_date = pd.to_datetime(custom_date_str, errors="coerce")
            if custom_date is pd.NaT:
                return df, f"Invalid custom date provided: {custom_date_str}"
            df[col] = temp.fillna(custom_date)
        elif sub_operation == "add_missing_flag":
            df["is_date_missing"] = temp.isna().astype(int)
        elif sub_operation == "drop_missing":
            df = df[temp.notna()]
        else:
            return df, f"Unknown sub_operation: {sub_operation}"
    except Exception as e:
        return df, f"Error applying operation '{sub_operation}': {str(e)}"

    return df, None


# -------------------------
# MAIN EXECUTION
# -------------------------
def main():
    try:
        args = json.loads(sys.argv[1])
        csv_path = args.get("csv_path")
        col = args.get("column_name")
        operation = args.get("operation")
        sub = args.get("sub_operation")
        params = args.get("params", {})

        # Validate file
        if not os.path.exists(csv_path):
            print(json.dumps({"success": False, "message": f"File not found: {csv_path}"}))
            return

        # Read CSV or XLSX dynamically
        if csv_path.endswith(".csv"):
            df = pd.read_csv(csv_path)
        elif csv_path.endswith(".xlsx"):
            df = pd.read_excel(csv_path, engine="openpyxl")
        else:
            print(json.dumps({"success": False, "message": "Unsupported file type"}))
            return

        # Strip column names
        df.columns = df.columns.str.strip()

        # Check column exists
        if col not in df.columns:
            print(json.dumps({
                "success": False,
                "message": f"Column '{col}' not found. Available columns: {df.columns.tolist()}"
            }))
            return

        # Operation check
        if operation != "missing_handling":
            print(json.dumps({"success": False, "message": f"Invalid operation: {operation}"}))
            return

        # -------------------------
        # Apply missing handling (strict date only)
        # -------------------------
        df, err = handle_missing(df, col, sub, params)
        if err:
            print(json.dumps({"success": False, "message": err}))
            return

        # Save back
        if csv_path.endswith(".xlsx"):
            df.to_excel(csv_path, index=False, engine="openpyxl")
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
