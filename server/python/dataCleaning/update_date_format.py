import sys
import json
import pandas as pd
import traceback
import os

try:
    # 1️⃣ Arguments
    file_path = sys.argv[1]
    columns_info = json.loads(sys.argv[2])  # [{"column": "Order_Date", "format": "DD-MM-YYYY"}, ...]

    # 2️⃣ Load dataset
    ext = os.path.splitext(file_path)[1].lower()

    if ext == ".csv":
        df = pd.read_csv(file_path)
    elif ext == ".tsv":
        df = pd.read_csv(file_path, sep="\t")
    elif ext in [".xlsx", ".xls"]:
        df = pd.read_excel(file_path)
    else:
        print(json.dumps({"error": f"Unsupported file type: {ext}"}))
        sys.exit(1)

    # 3️⃣ Supported output format mapping
    format_map = {
        "YYYY-MM-DD": "%Y-%m-%d",
        "DD-MM-YYYY": "%d-%m-%Y",
        "MM-DD-YYYY": "%m-%d-%Y",
        "DD/MM/YYYY": "%d/%m/%Y",
        "MM/DD/YYYY": "%m/%d/%Y",
        "YYYY/MM/DD": "%Y/%m/%d"
    }

    # 4️⃣ Process each column
    for col_info in columns_info:
        column = col_info["column"]
        target_format = col_info.get("format", "YYYY-MM-DD")

        if column not in df.columns:
            continue  # skip missing columns

        try:
            # First convert column to datetime (auto infer mixed formats)
            df[column] = pd.to_datetime(df[column], errors="coerce", dayfirst=False, infer_datetime_format=True)

            # Then apply desired target format as string
            df[column] = df[column].dt.strftime(format_map.get(target_format, "%Y-%m-%d"))

        except Exception as e:
            # Return first 10 invalid values
            sample_values = df[column].head(10).tolist()
            print(json.dumps({
                "error": f"Date conversion failed for '{column}'",
                "sample_values": sample_values
            }))
            sys.exit(1)

    # 5️⃣ Save updated file
    try:
        if ext == ".csv":
            df.to_csv(file_path, index=False)
        elif ext == ".tsv":
            df.to_csv(file_path, index=False, sep="\t")
        elif ext in [".xlsx", ".xls"]:
            df.to_excel(file_path, index=False, engine="openpyxl")
    except Exception as e:
        print(json.dumps({"error": f"Failed to save file: {str(e)}"}))
        sys.exit(1)

    # 6️⃣ Return success JSON with preview
    print(json.dumps({
        "status": "success",
        "message": "Date formats updated successfully",
        "preview": json.loads(df.head(5).to_json(orient="records"))
    }))

except Exception as e:
    print(traceback.format_exc(), file=sys.stderr)
    print(json.dumps({"error": str(e)}))
    sys.exit(1)
