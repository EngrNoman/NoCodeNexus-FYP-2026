import sys
import json
import pandas as pd
import numpy as np
import os

# ==========================================
# SAFE EXIT FUNCTION
# ==========================================
def exit_error(message):
    print(json.dumps({
        "success": False,
        "message": message
    }))
    sys.exit(0)

# ==========================================
# LOAD / SAVE FILE (CSV + EXCEL)
# ==========================================
def load_file(file_path):
    try:
        ext = file_path.split(".")[-1].lower()
        if ext == "csv":
            return pd.read_csv(file_path)
        elif ext in ["xlsx", "xls"]:
            return pd.read_excel(file_path)
        else:
            exit_error("Unsupported file format. Only CSV and Excel allowed.")
    except Exception as e:
        exit_error(f"File load error: {str(e)}")

def save_file(df, file_path):
    try:
        ext = file_path.split(".")[-1].lower()
        if ext == "csv":
            df.to_csv(file_path, index=False)
        else:
            df.to_excel(file_path, index=False)
    except Exception as e:
        exit_error(f"File save error: {str(e)}")

# ==========================================
# TYPE VALIDATION HELPERS
# ==========================================
def is_numeric(series):
    return pd.api.types.is_numeric_dtype(series)

def is_datetime(series):
    return pd.api.types.is_datetime64_any_dtype(series)

def is_categorical(series):
    return pd.api.types.is_object_dtype(series) or pd.api.types.is_categorical_dtype(series)

def is_valid_date_column(series, threshold=0.8):
    if is_datetime(series):
        return True

    if not is_categorical(series):
        return False

    converted = pd.to_datetime(series, errors='coerce')
    valid_ratio = converted.notna().sum() / len(series)
    return valid_ratio >= threshold

# ==========================================
# FEATURE ENGINEERING OPERATIONS
# ==========================================
def generate_date_features(df, col, features):
    if not is_valid_date_column(df[col]):
        exit_error(f"Column '{col}' is not a valid date column (minimum 80% valid date values required).")

    df[col] = pd.to_datetime(df[col], errors='coerce')

    if "year" in features:
        df[f"{col}_year"] = df[col].dt.year
    if "month" in features:
        df[f"{col}_month"] = df[col].dt.month
    if "day" in features:
        df[f"{col}_day"] = df[col].dt.day
    if "day_of_week" in features:
        df[f"{col}_day_of_week"] = df[col].dt.dayofweek
    if "is_weekend" in features:
        df[f"{col}_is_weekend"] = df[col].dt.dayofweek >= 5

    return df

def transform_column(df, col, sub, params):
    if not is_numeric(df[col]):
        exit_error(f"Transformation '{sub}' allowed only on numeric columns.")

    if sub == "standardize":
        if df[col].std() == 0:
            exit_error("Cannot standardize column with zero standard deviation.")
        df[col] = (df[col] - df[col].mean()) / df[col].std()

    elif sub == "normalize":
        if df[col].max() == df[col].min():
            exit_error("Cannot normalize column with zero range.")
        df[col] = (df[col] - df[col].min()) / (df[col].max() - df[col].min())

    elif sub == "sqrt":
        if (df[col] < 0).any():
            exit_error("Square root transformation not allowed on negative values.")
        df[col] = np.sqrt(df[col])

    elif sub == "binning":
        bins = params.get("bins", 5)
        if df[col].nunique() < bins:
            exit_error("Not enough unique values for binning.")
        df[f"{col}_binned"] = pd.qcut(df[col], q=bins, duplicates="drop")

    else:
        exit_error(f"Unknown transformation type '{sub}'.")

    return df

def encode_categorical(df, col, sub):
    if not is_categorical(df[col]):
        exit_error("Categorical encoding allowed only on string/categorical columns.")

    unique_count = df[col].nunique()

    if sub == "label_encoding":
        df[col] = df[col].astype("category").cat.codes

    elif sub == "one_hot":
        if unique_count > 100:
            exit_error("One-hot encoding not allowed on high cardinality column (>100 unique values).")
        df = pd.get_dummies(df, columns=[col], prefix=col)

    elif sub == "binary_encoding":
        codes = df[col].astype("category").cat.codes
        max_len = len(bin(codes.max())[2:])
        for i in range(max_len):
            df[f"{col}_bin_{i}"] = codes.apply(lambda x: (x >> i) & 1)

    else:
        exit_error(f"Unknown encoding type '{sub}'.")

    return df

def interaction_features(df, col1, col2, sub):
    if col2 not in df.columns:
        exit_error(f"Column '{col2}' not found.")

    if not is_numeric(df[col1]) or not is_numeric(df[col2]):
        exit_error("Interaction features allowed only between numeric columns.")

    if sub == "multiply":
        df[f"{col1}_x_{col2}"] = df[col1] * df[col2]

    elif sub == "divide":
        if (df[col2] == 0).any():
            exit_error("Division by zero detected in second column.")
        df[f"{col1}_div_{col2}"] = df[col1] / df[col2]

    elif sub == "add":
        df[f"{col1}_plus_{col2}"] = df[col1] + df[col2]

    elif sub == "subtract":
        df[f"{col1}_minus_{col2}"] = df[col1] - df[col2]

    else:
        exit_error(f"Unknown interaction type '{sub}'.")

    return df

# ==========================================
# MAIN
# ==========================================
def main():
    if len(sys.argv) < 2:
        exit_error("No arguments received.")

    try:
        args = json.loads(sys.argv[1])
    except:
        exit_error("Invalid JSON input.")

    file_path = args.get("file_path")
    column_name = args.get("column_name")
    operation = args.get("operation")
    sub_operation = args.get("sub_operation")
    params = args.get("params", {})

    if not file_path or not column_name or not operation:
        exit_error("file_path, column_name and operation are required.")

    df = load_file(file_path)

    if column_name not in df.columns:
        exit_error(f"Column '{column_name}' not found in dataset.")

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
            if not col2:
                exit_error("Second column required for interaction.")
            df = interaction_features(df, column_name, col2, sub_operation)

        else:
            exit_error(f"Unknown operation '{operation}'.")

    except Exception as e:
        exit_error(f"Processing error: {str(e)}")

    save_file(df, file_path)

    # JSON safe summary
    df_for_json = df.copy()
    for col in df_for_json.columns:
        if pd.api.types.is_datetime64_any_dtype(df_for_json[col]):
            df_for_json[col] = df_for_json[col].astype(str)

    summary = {
        "rows": len(df_for_json),
        "columns": df_for_json.columns.tolist(),
        "sample_data": (
            df_for_json
            .head(5)
            .replace({np.nan: None})
            .to_dict(orient="records")
        )
    }

    print(json.dumps({
        "success": True,
        "message": "Feature engineering applied successfully.",
        "output_file": file_path,
        "summary": summary
    }))


if __name__ == "__main__":
    main()
