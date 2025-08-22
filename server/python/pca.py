import sys
import pandas as pd
import json

def main():
    # In the future: actual PCA logic
    # For now: load CSV and return shape
    file_path = sys.argv[1]
    df = pd.read_csv(file_path)

    result = {
        "message": "PCA basic script executed successfully.",
        "rows": df.shape[0],
        "columns": df.shape[1]
    }
    print(json.dumps(result))

if __name__ == "__main__":
    main()
