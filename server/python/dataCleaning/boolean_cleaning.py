import sys
import json
import pandas as pd

# -----------------------------------------
# SAFE JSON ARGUMENT PARSING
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
# VALIDATION
# -----------------------------------------
if not file_path or not column_name or not operation:
    print(json.dumps({"success": False, "message": "file_path, column_name, operation required"}))
    sys.exit(0)

# -----------------------------------------
# LOAD / SAVE FUNCTIONS
# -----------------------------------------
def load_file(path):
    try:
        ext = path.split(".")[-1].lower()
        if ext == "csv":
            return pd.read_csv(path)
        else:
            return pd.read_excel(path)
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

# -----------------------------------------
# CHECK COLUMN EXISTS
# -----------------------------------------
df = load_file(file_path)
if column_name not in df.columns:
    print(json.dumps({"success": False, "message": f"Column '{column_name}' not found"}))
    sys.exit(0)

# =========================================
# CLEANING FUNCTIONS
# =========================================
def fill_missing(df, col, sub, params):
    try:
        if sub == "fill_true":
            df[col] = df[col].fillna(True)
        elif sub == "fill_false":
            df[col] = df[col].fillna(False)
        return df
    except:
        return df

def fix_invalid(df, col, sub, params):
    try:
        if sub == "convert_yes_no":
            df[col] = df[col].map({"yes": True, "no": False, "Yes": True, "No": False})
        elif sub == "convert_true_false":
            df[col] = df[col].map({"True": True, "False": False, True: True, False: False})
        elif sub == "convert_1_0":
            df[col] = df[col].map({1: True, 0: False, "1": True, "0": False})
        return df
    except:
        return df

def remove_duplicates(df, col):
    try:
        return df.drop_duplicates(subset=[col])
    except:
        return df

# =========================================
# APPLY OPERATION
# =========================================
try:
    if operation == "fill_missing":
        df = fill_missing(df, column_name, sub_operation, params)
    elif operation == "fix_invalid":
        df = fix_invalid(df, column_name, sub_operation, params)
    elif operation == "remove_duplicates":
        df = remove_duplicates(df, column_name)
except Exception as e:
    print(json.dumps({"success": False, "message": f"Processing error: {str(e)}"}))
    sys.exit(0)

# =========================================
# SAVE FILE & RETURN SUMMARY
# =========================================
save_file(df, file_path)

summary = {
    "rows": len(df),
    "unique_values": df[column_name].nunique(),
    "sample_values": df[column_name].unique()[:10].tolist()
}

print(json.dumps({
    "success": True,
    "output_file": file_path,
    "summary": summary
}))
