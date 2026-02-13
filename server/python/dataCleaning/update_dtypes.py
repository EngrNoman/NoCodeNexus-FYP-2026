import sys
import pandas as pd
import json
import os

def can_convert_to_numeric(series):
    """Check if series can be converted to numeric safely"""
    try:
        pd.to_numeric(series, errors='raise')
        return True
    except:
        return False

def can_convert_to_date(series):
    """Check if series can be converted to datetime safely"""
    try:
        pd.to_datetime(series, errors='raise')
        return True
    except:
        return False

def main():
    # -----------------------------
    # 1️⃣ Arguments validation
    # -----------------------------
    if len(sys.argv) < 3:
        print(json.dumps({"message": "Error: Missing arguments", "data": {}}))
        sys.exit(1)

    file_path = sys.argv[1]
    column_types_json = sys.argv[2]

    # -----------------------------
    # 2️⃣ Parse JSON input
    # -----------------------------
    try:
        column_types = json.loads(column_types_json)
    except json.JSONDecodeError:
        print(json.dumps({"message": "Error: Invalid JSON input", "data": {}}))
        sys.exit(1)

    file_extension = os.path.splitext(file_path)[1].lower()

    # -----------------------------
    # 3️⃣ Load dataset
    # -----------------------------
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
            print(json.dumps({"message": f"Error: Unsupported file type: {file_extension}", "data": {}}))
            sys.exit(1)
    except Exception as e:
        print(json.dumps({"message": f"Error: Could not read file - {str(e)}", "data": {}}))
        sys.exit(1)

    # -----------------------------
    # 4️⃣ Type mapping
    # -----------------------------
    type_map = {
        "int": "int64",
        "float": "float64",
        "str": "object",
        "date": "datetime64[ns]",
        "bool": "bool",
    }

    success_columns = []
    failed_columns = []

    # -----------------------------
    # 5️⃣ Column type conversion
    # -----------------------------
    for item in column_types:
        col = item.get("column")
        dtype = item.get("dtype")

        if col not in df.columns:
            failed_columns.append({col: "Column not found in dataset"})
            continue

        if dtype not in type_map:
            failed_columns.append({col: f"Invalid target dtype '{dtype}'"})
            continue

        try:
            if dtype == "date":
                if not can_convert_to_date(df[col]):
                    failed_columns.append({col: "Cannot convert to Date (invalid values)"})
                    continue
                df[col] = pd.to_datetime(df[col])
            elif dtype in ["int", "float"]:
                if not can_convert_to_numeric(df[col]):
                    failed_columns.append({col: f"Cannot convert to Number ({dtype})"})
                    continue
                df[col] = df[col].astype(type_map[dtype])
            else:  # str or bool
                df[col] = df[col].astype(type_map[dtype])

            # Record success with applied type
            success_columns.append({"column": col, "applied_type": dtype})

        except Exception as e:
            failed_columns.append({col: str(e)})

    # -----------------------------
    # 6️⃣ Save updated dataset
    # -----------------------------
    try:
        if file_extension == '.csv':
            df.to_csv(file_path, index=False, encoding='utf-8-sig')
        elif file_extension == '.tsv':
            df.to_csv(file_path, index=False, sep='\t', encoding='utf-8-sig')
        elif file_extension in ['.xlsx', '.xls']:
            df.to_excel(file_path, index=False, engine='openpyxl')
    except Exception as e:
        print(json.dumps({"message": f"Error: Could not save file - {str(e)}", "data": {}}))
        sys.exit(1)

    # -----------------------------
    # 7️⃣ Structured JSON output (human-readable)
    # -----------------------------
    if failed_columns:
        # Build human-friendly message
        messages = []
        for item in failed_columns:
            for col, reason in item.items():
                if "numeric" in reason.lower() or "number" in reason.lower():
                    messages.append(f"Cannot convert column '{col}' to Number. Please check your data.")
                elif "date" in reason.lower():
                    messages.append(f"Cannot convert column '{col}' to Date. Please check your data.")
                else:
                    messages.append(f"Column '{col}' conversion failed: {reason}")
        human_message = " | ".join(messages)

        result = {
            "message": human_message,
            "data": {
                "status": "partial_failure",
                "updated_file": file_path,
                "success_columns": success_columns,
                "failed_columns": failed_columns
            }
        }
    else:
        # Build success message with column-wise info
        applied_info = ", ".join([f"{col['column']} → {col['applied_type']}" for col in success_columns])
        human_message = f"Datatype updated successfully: {applied_info}" if applied_info else "Datatype updated successfully"

        result = {
            "message": human_message,
            "data": {
                "status": "updated",
                "updated_file": file_path,
                "success_columns": success_columns,
                "failed_columns": []
            }
        }

    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
