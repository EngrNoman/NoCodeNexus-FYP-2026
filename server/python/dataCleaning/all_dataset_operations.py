import sys
import json
import pandas as pd
import os

def load_file(file_path):
    ext = os.path.splitext(file_path)[1].lower()
    if ext == ".csv":
        return pd.read_csv(file_path)
    elif ext in [".xls", ".xlsx"]:
        return pd.read_excel(file_path)
    else:
        raise ValueError(f"Unsupported file format: {ext}")

def apply_operation(df, operation):
    if operation == "drop_duplicates":
        df = df.drop_duplicates()
    elif operation == "remove_null":
        df = df.dropna()  # drops all rows where any column is null
    elif operation == "remove_constant_columns":
        df = df.loc[:, df.nunique() > 1]
    elif operation == "strip_text":
        for col in df.select_dtypes(include='object').columns:
            df[col] = df[col].str.strip().str.lower()
    elif operation == "rename_columns":
        df.columns = [col.strip().lower().replace(" ", "_") for col in df.columns]
    elif operation == "data_type_conversion":
        for col in df.columns:
            try:
                df[col] = pd.to_numeric(df[col])
            except:
                try:
                    df[col] = pd.to_datetime(df[col])
                except:
                    df[col] = df[col].astype(str)
    elif operation == "remove_outliers":
        for col in df.select_dtypes(include='number').columns:
            Q1 = df[col].quantile(0.25)
            Q3 = df[col].quantile(0.75)
            IQR = Q3 - Q1
            df = df[(df[col] >= Q1 - 1.5*IQR) & (df[col] <= Q3 + 1.5*IQR)]
    elif operation == "cap_extremes":
        for col in df.select_dtypes(include='number').columns:
            lower = df[col].quantile(0.01)
            upper = df[col].quantile(0.99)
            df[col] = df[col].clip(lower, upper)
    else:
        raise ValueError(f"Unsupported operation: {operation}")
    return df

if __name__ == "__main__":
    args = json.loads(sys.argv[1])
    file_path = args.get("file_path")
    operation = args.get("operation")

    try:
        df = load_file(file_path)
        df_cleaned = apply_operation(df, operation)

        # Overwrite the original file instead of creating a new one
        ext = os.path.splitext(file_path)[1].lower()
        if ext == ".csv":
            df_cleaned.to_csv(file_path, index=False)
        elif ext in [".xls", ".xlsx"]:
            df_cleaned.to_excel(file_path, index=False)

        result = {"success": True, "message": f"Operation '{operation}' applied successfully to the original file.", "file": file_path}
    except Exception as e:
        result = {"success": False, "error": str(e)}

    print(json.dumps(result))