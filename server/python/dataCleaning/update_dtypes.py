import sys
import pandas as pd
import json
import os

def main():
    if len(sys.argv) < 3:
        print("Usage: python update_dtypes.py <file_path> <column_types_json>")
        sys.exit(1)

    file_path = sys.argv[1]
    column_types_json = sys.argv[2]

    try:
        column_types = json.loads(column_types_json)
    except json.JSONDecodeError:
        print(json.dumps({"error": "Invalid JSON input"}))
        sys.exit(1)

    file_extension = os.path.splitext(file_path)[1].lower()

    # ✅ Load dataset
    try:
        if file_extension == '.csv':
            try:
                df = pd.read_csv(file_path, encoding='utf-8')
            except UnicodeDecodeError:
                df = pd.read_csv(file_path, encoding='latin1')

        elif file_extension == '.tsv':
            try:
                df = pd.read_csv(file_path, sep='\t', encoding='utf-8')
            except UnicodeDecodeError:
                df = pd.read_csv(file_path, sep='\t', encoding='latin1')

        elif file_extension in ['.xlsx', '.xls']:
            df = pd.read_excel(file_path)
        else:
            print(json.dumps({"error": f"Unsupported file type: {file_extension}"}))
            sys.exit(1)
    except Exception as e:
        print(json.dumps({"error": f"Error reading file: {str(e)}"}))
        sys.exit(1)

    # ✅ Type mapping
    type_map = {
        "int": "int64",
        "float": "float64",
        "str": "object",
        "date": "datetime64[ns]",
        "bool": "bool",
        # "numeric": "int64"
    }

    success_columns = []
    failed_columns = []

    for item in column_types:
        col = item.get("column")
        dtype = item.get("dtype")

        if col in df.columns and dtype in type_map:
            try:
                if dtype == "date":
                    df[col] = pd.to_datetime(df[col], errors="coerce")
                else:
                    df[col] = df[col].astype(type_map[dtype])
                success_columns.append(col)
            except Exception as e:
                failed_columns.append({col: str(e)})

    # ✅ Save back to same file
    try:
        if file_extension == '.csv':
            df.to_csv(file_path, index=False, encoding='utf-8-sig')
        elif file_extension == '.tsv':
            df.to_csv(file_path, index=False, sep='\t', encoding='utf-8-sig')
        elif file_extension in ['.xlsx', '.xls']:
            df.to_excel(file_path, index=False, engine='openpyxl')
    except Exception as e:
        print(json.dumps({"error": f"Error writing file: {str(e)}"}))
        sys.exit(1)
    
    # ✅ Output structured JSON
    result = {
        "status": "updated",
        "updated_file": file_path,
        "success_columns": success_columns,
        "failed_columns": failed_columns
    }
    print(json.dumps(result))

if __name__ == "__main__":
    main()
