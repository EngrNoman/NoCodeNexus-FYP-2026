import sys
import json
import pandas as pd
import numpy as np
import os

# -----------------------
# LOAD / SAVE FILE
# -----------------------
def load_file(file_path):
    ext = file_path.split(".")[-1].lower()
    if ext == "csv":
        return pd.read_csv(file_path)
    else:
        return pd.read_excel(file_path)

def save_file(df, file_path):
    ext = file_path.split(".")[-1].lower()
    if ext == "csv":
        df.to_csv(file_path, index=False)
    else:
        df.to_excel(file_path, index=False)

# -----------------------
# FEATURE ENGINEERING FUNCTIONS
# -----------------------
def generate_date_features(df, col, features):
    df[col] = pd.to_datetime(df[col], errors='coerce')
    if "year" in features: df[f"{col}_year"] = df[col].dt.year
    if "month" in features: df[f"{col}_month"] = df[col].dt.month
    if "day" in features: df[f"{col}_day"] = df[col].dt.day
    if "day_of_week" in features: df[f"{col}_day_of_week"] = df[col].dt.dayofweek
    if "is_weekend" in features: df[f"{col}_is_weekend"] = df[col].dt.dayofweek >= 5
    return df

def transform_column(df, col, sub, params):
    if sub == "standardize":
        df[col] = (df[col] - df[col].mean()) / df[col].std()
    elif sub == "normalize":
        df[col] = (df[col] - df[col].min()) / (df[col].max() - df[col].min())
    elif sub == "sqrt":
        df[col] = np.sqrt(df[col].clip(lower=0))
    elif sub == "binning":
        bins = params.get("bins", 5)
        df[f"{col}_binned"] = pd.qcut(df[col], q=bins, duplicates="drop")
    return df

def encode_categorical(df, col, sub):
    if sub == "label_encoding":
        df[col] = df[col].astype("category").cat.codes
    elif sub == "one_hot":
        df = pd.get_dummies(df, columns=[col], prefix=col)
    elif sub == "binary_encoding":
        codes = df[col].astype("category").cat.codes
        max_len = len(bin(codes.max())[2:])
        for i in range(max_len):
            df[f"{col}_bin_{i}"] = codes.apply(lambda x: (x >> i) & 1)
    return df

def interaction_features(df, col1, col2, sub):
    if sub == "multiply":
        df[f"{col1}_x_{col2}"] = df[col1] * df[col2]
    elif sub == "divide":
        df[f"{col1}_div_{col2}"] = df[col1] / df[col2].replace(0, np.nan)
    elif sub == "add":
        df[f"{col1}_plus_{col2}"] = df[col1] + df[col2]
    elif sub == "subtract":
        df[f"{col1}_minus_{col2}"] = df[col1] - df[col2]
    return df

# -----------------------
# MAIN SCRIPT
# -----------------------
def main():
    # JSON argument from Node.js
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
        print(json.dumps({"success": False, "message": "file_path, column_name & operation required"}))
        sys.exit(0)

    df = load_file(file_path)

    try:
        if operation == "generate_features":
            features = params.get("features", [])
            df = generate_date_features(df, column_name, features)

        elif operation == "transformation":
            df = transform_column(df, column_name, sub_operation, params)

        elif operation == "categorical_encoding":
            df = encode_categorical(df, column_name, sub_operation)

        elif operation == "interaction":
            col2 = params.get("column2")
            if col2:
                df = interaction_features(df, column_name, col2, sub_operation)

    except Exception as e:
        print(json.dumps({"success": False, "message": f"Processing error: {str(e)}"}))
        sys.exit(0)

    # Save updated file
    save_file(df, file_path)

    # -----------------------
    # JSON-SAFE SUMMARY
    # -----------------------
    df_for_json = df.copy()
    for col in df_for_json.columns:
        if pd.api.types.is_datetime64_any_dtype(df_for_json[col]):
            df_for_json[col] = df_for_json[col].astype(str)

    summary = {
        "rows": len(df_for_json),
        "columns": df_for_json.columns.tolist(),
        "sample_data": df_for_json.head(5).to_dict(orient="records")
    }

    print(json.dumps({
        "success": True,
        "output_file": file_path,
        "summary": summary
    }))

if __name__ == "__main__":
    main()
