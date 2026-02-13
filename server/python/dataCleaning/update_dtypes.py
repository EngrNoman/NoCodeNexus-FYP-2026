import sys
import pandas as pd
import json
import os

def main():
    try:
        # -----------------------------
        # 1️⃣ Arguments validation
        # -----------------------------
        if len(sys.argv) < 3:
            print(json.dumps({"message": "Error: Missing arguments", "data": {}}))
            sys.exit(1)

        file_path = sys.argv[1]
        column_types_json = sys.argv[2]

        # Parse JSON input
        try:
            column_types = json.loads(column_types_json)
        except json.JSONDecodeError:
            print(json.dumps({"message": "Error: Invalid JSON input", "data": {}}))
            sys.exit(1)

        # File extension
        file_extension = os.path.splitext(file_path)[1].lower()

        # -----------------------------
        # 2️⃣ Load dataset safely
        # -----------------------------
        try:
            if file_extension == '.csv':
                df = pd.read_csv(file_path, encoding='utf-8')
            elif file_extension == '.tsv':
                df = pd.read_csv(file_path, sep='\t', encoding='utf-8')
            elif file_extension in ['.xlsx', '.xls']:
                df = pd.read_excel(file_path, engine='openpyxl')
            else:
                raise ValueError(f"Unsupported file type: {file_extension}")
        except Exception as e:
            raise ValueError(f"Could not read file: {str(e)}")

        # Strip column names
        df.columns = df.columns.str.strip()

        # -----------------------------
        # 3️⃣ Type mapping
        # -----------------------------
        type_map = {
            "int": "int64",
            "float": "float64",
            "str": "object",
            "date": "datetime64[ns]",
            "bool": "bool"
        }

        success_columns = []
        failed_columns = []

        # -----------------------------
        # 4️⃣ Column-wise strict conversion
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
                current_dtype = df[col].dtype

                # ---------- DATE ----------
                if dtype == "date":
                    # 1️⃣ Already datetime → safe
                    if pd.api.types.is_datetime64_any_dtype(df[col]):
                        df[col] = pd.to_datetime(df[col], errors='raise')
                        success_columns.append({"column": col, "applied_type": "date"})
                        continue

                    # 2️⃣ Object/string → try convert
                    elif pd.api.types.is_object_dtype(df[col]) or pd.api.types.is_string_dtype(df[col]):
                        temp = pd.to_datetime(df[col], errors='coerce', infer_datetime_format=True)
                        if temp.notna().sum() == 0:
                            failed_columns.append({col: "Cannot convert to date (no valid date values)"})
                            continue
                        df[col] = temp
                        success_columns.append({"column": col, "applied_type": "date"})
                        continue

                    # 3️⃣ Numeric or other → reject
                    else:
                        failed_columns.append({col: f"Column '{col}' is not string/object/datetime type. Cannot apply date conversion."})
                        continue



                # ---------- NUMERIC ----------
                elif dtype in ["int", "float"]:
                    if not pd.api.types.is_numeric_dtype(df[col]):
                        failed_columns.append({col: f"Column '{col}' is not numeric. Only int/float allowed."})
                        continue
                    df[col] = df[col].astype(type_map[dtype])

                # ---------- STRING ----------
                elif dtype == "str":
                    if not pd.api.types.is_object_dtype(df[col]):
                        failed_columns.append({col: f"Column '{col}' is not string/object type."})
                        continue
                    df[col] = df[col].astype(str)

                # ---------- BOOL ----------
                elif dtype == "bool":
                    if not pd.api.types.is_bool_dtype(df[col]):
                        failed_columns.append({col: f"Column '{col}' is not boolean type."})
                        continue
                    df[col] = df[col].astype(bool)

                # Record success
                success_columns.append({"column": col, "applied_type": dtype})

            except Exception as e:
                failed_columns.append({col: str(e)})

        # -----------------------------
        # 5️⃣ Save updated dataset
        # -----------------------------
        try:
            if file_extension == '.csv':
                df.to_csv(file_path, index=False, encoding='utf-8-sig')
            elif file_extension == '.tsv':
                df.to_csv(file_path, index=False, sep='\t', encoding='utf-8-sig')
            else:
                df.to_excel(file_path, index=False, engine='openpyxl')
        except Exception as e:
            raise ValueError(f"Could not save file: {str(e)}")

        # -----------------------------
        # 6️⃣ Build JSON output
        # -----------------------------
        if failed_columns:
            messages = []
            for item in failed_columns:
                for c, reason in item.items():
                    if "numeric" in reason.lower():
                        messages.append(f"Cannot convert column '{c}' to Number. Please check your data.")
                    elif "date" in reason.lower():
                        messages.append(f"Cannot convert column '{c}' to Date. Please check your data.")
                    else:
                        messages.append(f"Column '{c}' conversion failed: {reason}")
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
            applied_info = ", ".join([f"{c['column']} → {c['applied_type']}" for c in success_columns])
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

    except Exception as e:
        # Always return proper JSON error
        print(json.dumps({"message": "Python script error", "error": str(e)}))


if __name__ == "__main__":
    main()
