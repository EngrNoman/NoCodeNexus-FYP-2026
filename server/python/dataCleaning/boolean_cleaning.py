import sys
import json
import pandas as pd
from pandas.api.types import is_bool_dtype

# =========================================
# SAFE ARGUMENT PARSING
# =========================================
if len(sys.argv) < 2:
    print(json.dumps({"success": False, "message": "No arguments received"}))
    sys.exit(0)

try:
    args = json.loads(sys.argv[1])
except Exception as e:
    print(json.dumps({"success": False, "message": f"Invalid JSON input: {str(e)}"}))
    sys.exit(0)

file_path = args.get("file_path")
column_name = args.get("column_name")
operation = args.get("operation")
sub_operation = args.get("sub_operation")
params = args.get("params", {})

if not file_path or not column_name or not operation:
    print(json.dumps({"success": False, "message": "file_path, column_name, operation required"}))
    sys.exit(0)

# =========================================
# LOAD FILE (CSV + EXCEL SUPPORT)
# =========================================
def load_file(path):
    try:
        ext = path.split(".")[-1].lower()
        if ext == "csv":
            return pd.read_csv(path)
        elif ext in ["xlsx", "xls"]:
            return pd.read_excel(path)
        else:
            raise ValueError("Unsupported file format. Only CSV and Excel allowed.")
    except Exception as e:
        print(json.dumps({"success": False, "message": f"File load error: {str(e)}"}))
        sys.exit(0)

def save_file(df, path):
    try:
        ext = path.split(".")[-1].lower()
        if ext == "csv":
            df.to_csv(path, index=False)
        elif ext in ["xlsx", "xls"]:
            df.to_excel(path, index=False)
        else:
            raise ValueError("Unsupported file format.")
    except Exception as e:
        print(json.dumps({"success": False, "message": f"File save error: {str(e)}"}))
        sys.exit(0)

# =========================================
# LOAD DATA
# =========================================
df = load_file(file_path)

if column_name not in df.columns:
    print(json.dumps({"success": False, "message": f"Column '{column_name}' not found"}))
    sys.exit(0)

col_series = df[column_name]

# =========================================
# STRICT BOOLEAN VALIDATION ENGINE
# =========================================
def is_strict_boolean(series):
    # Case 1: Already bool dtype
    if is_bool_dtype(series):
        return True

    # Case 2: Excel may load boolean-like values as object
    unique_vals = set(series.dropna().unique())

    allowed_boolean_values = {
        True, False,
        "True", "False",
        "true", "false",
        "YES", "NO", "Yes", "No", "yes", "no",
        1, 0, "1", "0"
    }

    if unique_vals.issubset(allowed_boolean_values):
        return True

    return False


if not is_strict_boolean(col_series):
    print(json.dumps({
        "success": False,
        "message": f"Column '{column_name}' is not BOOLEAN type. Boolean operations allowed only on boolean-like columns."
    }))
    sys.exit(0)

# Convert to proper boolean type safely
df[column_name] = df[column_name].map({
    "True": True, "False": False,
    "true": True, "false": False,
    "YES": True, "NO": False,
    "Yes": True, "No": False,
    "yes": True, "no": False,
    1: True, 0: False,
    "1": True, "0": False,
    True: True, False: False
})

# =========================================
# BOOLEAN CLEANING OPERATIONS
# =========================================
def fill_missing(df, col, sub):
    if sub == "fill_true":
        df[col] = df[col].fillna(True)
    elif sub == "fill_false":
        df[col] = df[col].fillna(False)
    else:
        raise ValueError("Invalid sub_operation for fill_missing")
    return df

def remove_duplicates(df, col):
    return df.drop_duplicates(subset=[col])

# =========================================
# APPLY OPERATION
# =========================================
try:
    if operation == "fill_missing":
        df = fill_missing(df, column_name, sub_operation)

    elif operation == "remove_duplicates":
        df = remove_duplicates(df, column_name)

    else:
        print(json.dumps({
            "success": False,
            "message": f"Invalid operation '{operation}'"
        }))
        sys.exit(0)

except Exception as e:
    print(json.dumps({
        "success": False,
        "message": f"Processing error: {str(e)}"
    }))
    sys.exit(0)

# =========================================
# SAVE + SUMMARY
# =========================================
save_file(df, file_path)

summary = {
    "rows": len(df),
    "unique_values": df[column_name].nunique(),
    "sample_values": df[column_name].dropna().unique()[:10].tolist()
}

print(json.dumps({
    "success": True,
    "output_file": file_path,
    "summary": summary
}))
