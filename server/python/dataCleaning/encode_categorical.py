import pandas as pd
import sys
import json

def encode_categoricals(path):
    df = pd.read_csv(path)
    df = pd.get_dummies(df)
    df.to_csv(path, index=False)
    return df.head().to_json()

if __name__ == "__main__":
    path = sys.argv[1]
    print(encode_categoricals(path))
