import sys
import json
import pandas as pd
import os

# -----------------------------------------
# SAFE ARGUMENT READ
# -----------------------------------------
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

# -----------------------------------------
# REQUIRED VALIDATION
# -----------------------------------------
if not file_path or not column_name or not operation:
    print(json.dumps({
        "success": False,
        "message": "file_path, column_name, operation required"
    }))
    sys.exit(0)

# -----------------------------------------
# LOAD FILE
# -----------------------------------------
def load_file(path):
    try:
        ext = path.split(".")[-1].lower()
        if ext == "csv":
            return pd.read_csv(path)
        elif ext in ["xlsx", "xls"]:
            return pd.read_excel(path)
        else:
            raise Exception("Unsupported file type")
    except Exception as e:
        print(json.dumps({"success": False, "message": f"File load error: {str(e)}"}))
        sys.exit(0)


def save_file(df, path):
    try:
        ext = path.split(".")[-1].lower()
        if ext == "csv":
            df.to_csv(path, index=False)
        else:
            df.to_excel(path, index=False)
    except Exception as e:
        print(json.dumps({"success": False, "message": f"File save error: {str(e)}"}))
        sys.exit(0)


df = load_file(file_path)

# -----------------------------------------
# COLUMN CHECK
# -----------------------------------------
if column_name not in df.columns:
    print(json.dumps({
        "success": False,
        "message": f"Column '{column_name}' not found"
    }))
    sys.exit(0)

# -----------------------------------------
# STRICT TYPE CHECK (CATEGORICAL ONLY)
# -----------------------------------------
if not (
    pd.api.types.is_object_dtype(df[column_name]) or
    pd.api.types.is_string_dtype(df[column_name]) or
    pd.api.types.is_categorical_dtype(df[column_name])
):
    print(json.dumps({
        "success": False,
        "message": f"Operation '{operation}' can only be applied to categorical/string columns. Column '{column_name}' is not categorical."
    }))
    sys.exit(0)

# -----------------------------------------
# CLEANING FUNCTIONS
# -----------------------------------------

def fill_missing(df, col, sub, params):
    if sub == "mode":
        df[col] = df[col].fillna(df[col].mode()[0])
    elif sub == "custom":
        df[col] = df[col].fillna(params.get("custom_value"))
    elif sub == "ffill":
        df[col] = df[col].fillna(method="ffill")
    elif sub == "bfill":
        df[col] = df[col].fillna(method="bfill")
    else:
        raise Exception("Invalid sub_operation for fill_missing")
    return df


def standardize_text(df, col, sub, params):

    if sub == "lowercase":
        df[col] = df[col].astype(str).str.lower()

    elif sub == "trim":
        df[col] = df[col].astype(str).str.strip()

    elif sub == "replace_typos":
        typo_map = params.get("typo_map", {})
        df[col] = df[col].replace(typo_map)

    else:
        raise Exception("Invalid sub_operation for standardize_text")

    return df


def fix_invalid(df, col, sub, params):

    valid_values = params.get("valid_values", [])

    if sub == "replace_with_unknown":
        df[col] = df[col].apply(lambda x: x if x in valid_values else "Unknown")

    elif sub == "remove_rows":
        df = df[df[col].isin(valid_values)]

    else:
        raise Exception("Invalid sub_operation for fix_invalid")

    return df


def remove_duplicates(df, col):
    return df.drop_duplicates(subset=[col])


# -----------------------------------------
# APPLY OPERATION
# -----------------------------------------
try:

    if operation == "fill_missing":
        df = fill_missing(df, column_name, sub_operation, params)

    elif operation == "standardize_text":
        df = standardize_text(df, column_name, sub_operation, params)

    elif operation == "fix_invalid":
        df = fix_invalid(df, column_name, sub_operation, params)

    elif operation == "remove_duplicates":
        df = remove_duplicates(df, column_name)

    else:
        raise Exception("Invalid operation type")

except Exception as e:
    print(json.dumps({
        "success": False,
        "message": f"Processing error: {str(e)}"
    }))
    sys.exit(0)

# -----------------------------------------
# SAVE FILE
# -----------------------------------------
save_file(df, file_path)

# -----------------------------------------
# RESPONSE
# -----------------------------------------
summary = {
    "rows": len(df),
    "unique_values": df[column_name].nunique(),
    "sample_values": df[column_name].dropna().unique()[:10].tolist()
}

print(json.dumps({
    "success": True,
    "message": f"{operation} -> {sub_operation} applied successfully on categorical column '{column_name}'",
    "output_file": file_path,
    "summary": summary
}))
