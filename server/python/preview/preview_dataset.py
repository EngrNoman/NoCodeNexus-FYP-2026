import sys
import pandas as pd
import json

if __name__ == "__main__":
    try:
        file_path = sys.argv[1]
        df = pd.read_csv(file_path)

        # ✅ First 5 rows as preview
        preview = df.head(5).to_dict(orient="records")

        print(json.dumps(preview))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
