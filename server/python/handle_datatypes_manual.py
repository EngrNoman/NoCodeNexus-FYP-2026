import sys
import json
import pandas as pd

def manual_convert_dtypes(path, columns):
    df = pd.read_csv(path)

    for col in columns:
        col_name = col["column"]
        col_type = col["type"]

        try:
            if col_type == "int":
                df[col_name] = pd.to_numeric(df[col_name], errors="coerce").astype("Int64")
            elif col_type == "float":
                df[col_name] = pd.to_numeric(df[col_name], errors="coerce").astype("Float64")
            elif col_type == "str":
                df[col_name] = df[col_name].astype(str)
            elif col_type == "bool":
                df[col_name] = df[col_name].astype(bool)
        except Exception as e:
            return {
                "success": False,
                "message": f"Error converting column {col_name}: {str(e)}"
            }

    df.to_csv(path, index=False)

    return {
        "success": True,
        "message": "Manual data type conversion completed.",
        "columns": dict(df.dtypes.astype(str)),
        "preview": df.head().to_dict(orient="records")
    }

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(json.dumps({
            "success": False,
            "message": "Missing file path or columns argument"
        }))
        sys.exit()

    path = sys.argv[1]
    columns_json = sys.argv[2]

    try:
        columns = json.loads(columns_json)
    except Exception as e:
        print(json.dumps({
            "success": False,
            "message": f"Invalid columns JSON: {str(e)}",
            "raw_input": columns_json
        }))
        sys.exit()

    result = manual_convert_dtypes(path, columns)
    print(json.dumps(result))
