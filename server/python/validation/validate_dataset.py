import pandas as pd
import sys
import json

def validate_dataset(file_path):
    try:
        df = pd.read_csv(file_path)

        # Missing values
        missing_values = df.isnull().sum().to_dict()
        missing_values = {k: int(v) for k, v in missing_values.items() if v > 0}

        # Data type consistency check (optional logic can be expanded)
        data_type_issues = []
        for col in df.columns:
            if df[col].dtype == object:
                try:
                    pd.to_numeric(df[col])
                    data_type_issues.append(col)
                except:
                    continue

        # Column issues: check for empty col names or duplicates
        column_issues = []
        if '' in df.columns:
            column_issues.append("Empty column name found")
        if df.columns.duplicated().any():
            column_issues.append("Duplicate column names found")

        if not missing_values and not data_type_issues and not column_issues:
            return {
                "success": True,
                "message": "Validation passed.",
                "missing_values": {},
                "data_type_issues": [],
                "column_issues": []
            }

        return {
            "success": False,
            "message": "Validation failed.",
            "missing_values": missing_values,
            "data_type_issues": data_type_issues,
            "column_issues": column_issues
        }

    except Exception as e:
        return {"success": False, "message": str(e)}

if __name__ == "__main__":
    file_path = sys.argv[1]
    result = validate_dataset(file_path)
    print(json.dumps(result))
