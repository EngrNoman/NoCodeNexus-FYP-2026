import sys
import pandas as pd
import json

def auto_convert_dtypes(file_path):
    df = pd.read_csv(file_path)
    df = df.convert_dtypes()
    df.to_csv(file_path, index=False)  # overwrite the file

    preview = df.head(5).to_dict(orient='records')
    return {"success": True, "message": "Auto data type handling complete", "preview": preview}

if __name__ == "__main__":
    path = sys.argv[1]
    result = auto_convert_dtypes(path)
    print(json.dumps(result))
