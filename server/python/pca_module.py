import sys
import json
import pandas as pd
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
import numpy as np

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
# MAIN SCRIPT
# -----------------------
def main():
    if len(sys.argv) < 2:
        print(json.dumps({"success": False, "message": "No arguments received"}))
        sys.exit(0)

    try:
        args = json.loads(sys.argv[1])
    except Exception as e:
        print(json.dumps({"success": False, "message": f"Invalid JSON input: {str(e)}"}))
        sys.exit(0)

    file_path = args.get("file_path")
    columns = args.get("columns")
    n_components = args.get("n_components")
    variance_threshold = args.get("variance_threshold")

    if not file_path or not columns or not isinstance(columns, list) or len(columns) == 0:
        print(json.dumps({"success": False, "message": "file_path and columns array required"}))
        sys.exit(0)

    try:
        df = load_file(file_path)
        df_subset = df[columns]

        # Standardize
        scaler = StandardScaler()
        scaled_data = scaler.fit_transform(df_subset)

        # PCA
        if n_components:
            pca = PCA(n_components=n_components)
        elif variance_threshold:
            pca = PCA(n_components=variance_threshold)
        else:
            pca = PCA()  # keep all components

        pca_result = pca.fit_transform(scaled_data)

        # Add PCA components to dataframe
        # Create a readable PCA prefix using original column names
        col_prefix = "_".join(columns)  # e.g. age_income_score

# Add PCA components to original dataframe
        for i in range(pca_result.shape[1]):
           df[f"PCA_{col_prefix}_{i+1}"] = pca_result[:, i]

        save_file(df, file_path)

        # JSON-SAFE SUMMARY
        summary = {
            "original_columns": columns,
            "pca_components_added": pca_result.shape[1],
            "explained_variance_ratio": pca.explained_variance_ratio_.tolist()
        }

        print(json.dumps({
            "success": True,
            "output_file": file_path,
            "summary": summary
        }))

    except Exception as e:
        print(json.dumps({"success": False, "message": f"PCA processing error: {str(e)}"}))
        sys.exit(0)

if __name__ == "__main__":
    main()
