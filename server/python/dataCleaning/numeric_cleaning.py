import sys
import json
import pandas as pd
import numpy as np

# -----------------------------
# SAFELY LOAD PYTHON ARGUMENTS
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

# VALIDATION
if not file_path or not column or not operation:
    print(json.dumps({"success": False, "message": "csv_path, column_name & operation are required"}))
    sys.exit(0)

# --------------------------------------
# READ CSV
# --------------------------------------
try:
    df = pd.read_csv(file_path)
except Exception as e:
    print(json.dumps({"success": False, "message": f"Error loading file: {str(e)}"}))
    sys.exit(0)

# COLUMN CHECK
if column not in df.columns:
    print(json.dumps({"success": False, "message": f"Column '{column}' not found"}))
    sys.exit(0)

# --------------------------------------
# OPERATIONS
# --------------------------------------

# 1️⃣ Fill Missing
if operation == "fill_missing":
    if sub == "mean":
        df[column] = df[column].fillna(df[column].mean())
    elif sub == "median":
        df[column] = df[column].fillna(df[column].median())
    elif sub == "mode":
        df[column] = df[column].fillna(df[column].mode()[0])
    elif sub == "custom":
        df[column] = df[column].fillna(params.get("custom_value"))

# 2️⃣ Remove Outliers
elif operation == "remove_outliers":
    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)
    IQR = Q3 - Q1
    lower = Q1 - 1.5 * IQR
    upper = Q3 + 1.5 * IQR

    if sub == "remove_rows":
        df = df[(df[column] >= lower) & (df[column] <= upper)]
    elif sub == "replace_median":
        df[column] = np.where((df[column] < lower) | (df[column] > upper), df[column].median(), df[column])
    elif sub == "replace_mean":
        df[column] = np.where((df[column] < lower) | (df[column] > upper), df[column].mean(), df[column])
    elif sub == "replace_custom":
        custom = params.get("custom_value")
        df[column] = np.where((df[column] < lower) | (df[column] > upper), custom, df[column])

# 3️⃣ Fix Invalid
elif operation == "fix_invalid":
    if sub == "neg_to_zero":
        df[column] = df[column].apply(lambda x: 0 if x < 0 else x)

# 4️⃣ Round
elif operation == "round":
    if sub == "integer":
        df[column] = df[column].round(0).astype(int)
    elif sub == "decimals":
        decimals = params.get("decimals", 2)
        df[column] = df[column].round(decimals)

# 5️⃣ Remove Duplicates
elif operation == "remove_duplicates":
    df = df.drop_duplicates(subset=[column])

# --------------------------------------
# SAVE OUTPUT
# --------------------------------------
output_file = "cleaned_" + file_path.split("\\")[-1]
df.to_csv(output_file, index=False)

print(json.dumps({
    "success": True,
    "message": f"{operation} -> {sub} applied successfully",
    "output_file": output_file,
    "rows_after_cleaning": len(df)
}))
