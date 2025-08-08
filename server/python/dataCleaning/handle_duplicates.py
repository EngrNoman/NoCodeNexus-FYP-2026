import pandas as pd
import sys
import json

def remove_duplicates(path):
    df = pd.read_csv(path)
    before = df.shape[0]
    df.drop_duplicates(inplace=True)
    after = df.shape[0]
    df.to_csv(path, index=False)
    return json.dumps({"removed": before - after, "remaining": after})

if __name__ == "__main__":
    path = sys.argv[1]
    print(remove_duplicates(path))
