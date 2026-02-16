import sys
import json
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
import os


# -----------------------
# LOAD FILE
# -----------------------
def load_file(file_path):
    ext = file_path.split(".")[-1].lower()
    try:
        if ext == "csv":
            return pd.read_csv(file_path)
        elif ext in ["xlsx", "xls"]:
            return pd.read_excel(file_path)
        else:
            return None
    except Exception as e:
        return str(e)


# -----------------------
# SAVE FILE
# -----------------------
def save_file(df, file_path):
    ext = file_path.split(".")[-1].lower()
    try:
        if ext == "csv":
            df.to_csv(file_path, index=False)
        elif ext in ["xlsx", "xls"]:
            df.to_excel(file_path, index=False)
        else:
            return False
        return True
    except:
        return False


# -----------------------
# MAIN
# -----------------------
def main():

    # 1️⃣ JSON ARGUMENT VALIDATION
    if len(sys.argv) < 2:
        print(json.dumps({"success": False, "message": "No arguments received"}))
        sys.exit(0)

    try:
        args = json.loads(sys.argv[1])
    except:
        print(json.dumps({"success": False, "message": "Invalid JSON input"}))
        sys.exit(0)

    file_path = args.get("file_path")
    columns = args.get("columns")
    n_components = args.get("n_components")
    variance_threshold = args.get("variance_threshold")

    if not file_path or not columns or not isinstance(columns, list) or len(columns) == 0:
        print(json.dumps({
            "success": False,
            "message": "file_path and columns array required"
        }))
        sys.exit(0)

    if not os.path.exists(file_path):
        print(json.dumps({
            "success": False,
            "message": f"File not found: {file_path}"
        }))
        sys.exit(0)

    # 2️⃣ LOAD DATA
    df = load_file(file_path)

    if df is None:
        print(json.dumps({
            "success": False,
            "message": "Unsupported file type. Only CSV and Excel supported."
        }))
        sys.exit(0)

    if isinstance(df, str):
        print(json.dumps({
            "success": False,
            "message": f"File load error: {df}"
        }))
        sys.exit(0)

    # 3️⃣ COLUMN EXISTENCE CHECK
    for col in columns:
        if col not in df.columns:
            print(json.dumps({
                "success": False,
                "message": f"Column '{col}' not found in dataset"
            }))
            sys.exit(0)

    # 4️⃣ STRICT NUMERIC CHECK
    for col in columns:
        if not pd.api.types.is_numeric_dtype(df[col]):
            print(json.dumps({
                "success": False,
                "message": f"PCA can only be applied to numeric columns. Column '{col}' is not numeric."
            }))
            sys.exit(0)

    # 5️⃣ NULL CHECK
    if df[columns].isnull().sum().sum() > 0:
        print(json.dumps({
            "success": False,
            "message": "Selected columns contain null values. Please handle missing values before applying PCA."
        }))
        sys.exit(0)

    # 6️⃣ COMPONENT VALIDATION
    total_features = len(columns)

    if n_components:
        if not isinstance(n_components, int) or n_components <= 0:
            print(json.dumps({
                "success": False,
                "message": "n_components must be a positive integer"
            }))
            sys.exit(0)

        if n_components > total_features:
            print(json.dumps({
                "success": False,
                "message": f"n_components cannot be greater than number of selected columns ({total_features})"
            }))
            sys.exit(0)

    if variance_threshold:
        if not (0 < variance_threshold <= 1):
            print(json.dumps({
                "success": False,
                "message": "variance_threshold must be between 0 and 1"
            }))
            sys.exit(0)

    # 7️⃣ PCA PROCESS
    try:
        df_subset = df[columns]

        scaler = StandardScaler()
        scaled_data = scaler.fit_transform(df_subset)

        if n_components:
            pca = PCA(n_components=n_components)
        elif variance_threshold:
            pca = PCA(n_components=variance_threshold)
        else:
            pca = PCA()

        pca_result = pca.fit_transform(scaled_data)

        col_prefix = "_".join(columns)

        for i in range(pca_result.shape[1]):
            df[f"PCA_{col_prefix}_{i+1}"] = pca_result[:, i]

    except Exception as e:
        print(json.dumps({
            "success": False,
            "message": f"PCA processing error: {str(e)}"
        }))
        sys.exit(0)

    # 8️⃣ SAVE FILE (Overwrite Same File)
    if not save_file(df, file_path):
        print(json.dumps({
            "success": False,
            "message": "Failed to save updated file"
        }))
        sys.exit(0)

    # 9️⃣ SUCCESS RESPONSE
    print(json.dumps({
        "success": True,
        "output_file": file_path,
        "summary": {
            "original_columns": columns,
            "pca_components_added": pca_result.shape[1],
            "explained_variance_ratio": pca.explained_variance_ratio_.tolist()
        }
    }))


if __name__ == "__main__":
    main()
