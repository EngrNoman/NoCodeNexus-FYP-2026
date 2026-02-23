import sys
import json
import pandas as pd
import numpy as np
import os

# -----------------------------
# SAFE ARGUMENT PARSING
# -----------------------------
if len(sys.argv) < 2:
    print(json.dumps({"success": False, "message": "No JSON arguments provided"}))
    sys.exit(0)

try:
    args = json.loads(sys.argv[1])
except:
    print(json.dumps({"success": False, "message": "Invalid JSON argument"}))
    sys.exit(0)

file_path = args.get("csv_path")
column = args.get("column_name")
operation = args.get("operation")
sub = args.get("sub_operation")
params = args.get("params", {})

# REQUIRED VALIDATION
if not file_path or not column or not operation:
    print(json.dumps({
        "success": False,
        "message": "csv_path, column_name & operation are required"
    }))
    sys.exit(0)

# -----------------------------
# LOAD FILE
# -----------------------------
try:
    if file_path.endswith(".csv"):
        df = pd.read_csv(file_path)
    elif file_path.endswith(".xlsx"):
        df = pd.read_excel(file_path)
    else:
        print(json.dumps({
            "success": False,
            "message": "Unsupported file type. Only CSV and XLSX allowed."
        }))
        sys.exit(0)
except Exception as e:
    print(json.dumps({
        "success": False,
        "message": f"Error loading file: {str(e)}"
    }))
    sys.exit(0)

# COLUMN CHECK
if column not in df.columns:
    print(json.dumps({
        "success": False,
        "message": f"Column '{column}' not found in dataset."
    }))
    sys.exit(0)

# -----------------------------
# STRICT NUMERIC CHECK
# -----------------------------
if not pd.api.types.is_numeric_dtype(df[column]):
    print(json.dumps({
        "success": False,
        "message": f"Operation '{operation}' can only be applied to numeric columns. Column '{column}' is not numeric."
    }))
    sys.exit(0)

# -----------------------------
# APPLY OPERATIONS
# -----------------------------
try:

    # 1️⃣ Fill Missing
    if operation == "fill_missing":

        if sub == "mean":
            df[column] = df[column].fillna(df[column].mean())

        elif sub == "median":
            df[column] = df[column].fillna(df[column].median())

        elif sub == "mode":
            df[column] = df[column].fillna(df[column].mode()[0])

        elif sub == "custom":
            custom_value = params.get("custom_value")
            df[column] = df[column].fillna(custom_value)

        else:
            raise Exception("Invalid sub_operation for fill_missing")


    # 2️⃣ Remove Outliers (IQR Method)
    elif operation == "remove_outliers":

        Q1 = df[column].quantile(0.25)
        Q3 = df[column].quantile(0.75)
        IQR = Q3 - Q1

        lower = Q1 - 1.5 * IQR
        upper = Q3 + 1.5 * IQR

        if sub == "remove_rows":
            df = df[(df[column] >= lower) & (df[column] <= upper)]

        elif sub == "replace_median":
            df[column] = np.where(
                (df[column] < lower) | (df[column] > upper),
                df[column].median(),
                df[column]
            )

        elif sub == "replace_mean":
            df[column] = np.where(
                (df[column] < lower) | (df[column] > upper),
                df[column].mean(),
                df[column]
            )

        elif sub == "replace_custom":
            custom = params.get("custom_value")
            df[column] = np.where(
                (df[column] < lower) | (df[column] > upper),
                custom,
                df[column]
            )

        else:
            raise Exception("Invalid sub_operation for remove_outliers")


    # 3️⃣ Fix Invalid
    elif operation == "fix_invalid":

        if sub == "neg_to_zero":
            df[column] = df[column].apply(lambda x: 0 if x < 0 else x)
        else:
            raise Exception("Invalid sub_operation for fix_invalid")


    # 4️⃣ Round
    elif operation == "round":

        if sub == "integer":
            df[column] = df[column].round(0).astype(int)

        elif sub == "decimals":
            decimals = params.get("decimals", 2)
            df[column] = df[column].round(decimals)

        else:
            raise Exception("Invalid sub_operation for round")


    # 5️⃣ Remove Duplicates
    elif operation == "remove_duplicates":
        df = df.drop_duplicates(subset=[column])

    else:
        raise Exception("Invalid operation type")


except Exception as e:
    print(json.dumps({
        "success": False,
        "message": f"Operation failed: {str(e)}"
    }))
    sys.exit(0)

# -----------------------------
# SAVE FILE
# -----------------------------
# -----------------------------
# SAVE FILE (overwrite original)
# -----------------------------
try:
    df.to_csv(file_path, index=False)  # Original file overwrite

except Exception as e:
    print(json.dumps({
        "success": False,
        "message": f"Error saving file: {str(e)}"
    }))
    sys.exit(0)

# -----------------------------
# SUCCESS RESPONSE
# -----------------------------
# -----------------------------
print(json.dumps({
    "success": True,
    "message": f"{operation} -> {sub} applied successfully on numeric column '{column}'",
    "output_file": file_path,  # Original file path
    "rows_after_cleaning": len(df)
}))