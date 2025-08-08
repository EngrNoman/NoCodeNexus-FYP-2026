import pandas as pd
import sys
import json

def handle_missing(path):
    df = pd.read_csv(path)
    df.fillna(df.median(numeric_only=True), inplace=True)
    df.to_csv(path, index=False)
    return df.isnull().sum().to_json()

if __name__ == "__main__":
    path = sys.argv[1]
    print(handle_missing(path))
