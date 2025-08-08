import pandas as pd
import sys
from sklearn.preprocessing import StandardScaler

def scale_features(path):
    df = pd.read_csv(path)
    numeric_cols = df.select_dtypes(include=["number"]).columns
    scaler = StandardScaler()
    df[numeric_cols] = scaler.fit_transform(df[numeric_cols])
    df.to_csv(path, index=False)
    return df.head().to_json()

if __name__ == "__main__":
    path = sys.argv[1]
    print(scale_features(path))
