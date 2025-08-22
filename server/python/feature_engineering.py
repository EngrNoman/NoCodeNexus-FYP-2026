import sys
import pandas as pd
import json

def main():
    # In the future: real feature engineering logic
    # For now: load CSV and just return column list
    file_path = sys.argv[1]
    df = pd.read_csv(file_path)

    result = {
        "message": "Feature Engineering basic script executed successfully.",
        "columns": list(df.columns)
    }
    print(json.dumps(result))

if __name__ == "__main__":
    main()
